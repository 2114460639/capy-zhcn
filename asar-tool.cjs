// 极简 asar 读写（仅覆盖 Capy 这种无 unpacked 条目的场景），无第三方依赖
const fs = require('fs');
const path = require('path');

function readHeader(asarPath) {
  const fd = fs.openSync(asarPath, 'r');
  try {
    const head = Buffer.alloc(16);
    fs.readSync(fd, head, 0, 16, 0);
    const jsonLen = head.readUInt32LE(12);
    const jsonBuf = Buffer.alloc(jsonLen);
    fs.readSync(fd, jsonBuf, 0, jsonLen, 16);
    return {
      header: JSON.parse(jsonBuf.toString('utf8').replace(/\0+$/, '')),
      base: 8 + head.readUInt32LE(4)
    };
  } finally {
    fs.closeSync(fd);
  }
}

function hasFile(header, rel) {
  const parts = rel.split('/');
  let node = header;
  for (const part of parts) {
    if (!node.files || !node.files[part]) return false;
    node = node.files[part];
  }
  return !node.files;
}

function extractAll(asarPath, outDir) {
  const { header, base } = readHeader(asarPath);
  const fd = fs.openSync(asarPath, 'r');
  try {
    (function walk(node, prefix) {
      for (const name of Object.keys(node.files || {})) {
        const entry = node.files[name];
        const rel = prefix ? prefix + '/' + name : name;
        if (entry.files) {
          fs.mkdirSync(path.join(outDir, rel), { recursive: true });
          walk(entry, rel);
        } else {
          const dest = path.join(outDir, rel);
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          const buf = Buffer.alloc(entry.size);
          if (entry.size) fs.readSync(fd, buf, 0, entry.size, base + Number(entry.offset));
          fs.writeFileSync(dest, buf);
        }
      }
    })(header, '');
  } finally {
    fs.closeSync(fd);
  }
}

function packDir(srcDir, outPath) {
  const files = [];
  (function walk(dir, rel) {
    for (const name of fs.readdirSync(dir)) {
      const abs = path.join(dir, name);
      const next = rel ? rel + '/' + name : name;
      const stat = fs.statSync(abs);
      if (stat.isDirectory()) walk(abs, next);
      else files.push({ rel: next, abs, size: stat.size });
    }
  })(srcDir, '');
  files.sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));

  let offset = 0;
  for (const file of files) {
    file.offset = offset;
    offset += file.size;
    offset += (4 - (offset % 4)) % 4;
  }

  const root = { files: {} };
  for (const file of files) {
    const parts = file.rel.split('/');
    let node = root;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!node.files[parts[i]]) node.files[parts[i]] = { files: {} };
      node = node.files[parts[i]];
    }
    node.files[parts[parts.length - 1]] = { size: file.size, offset: String(file.offset) };
  }

  const json = JSON.stringify(root);
  const jsonLen = Buffer.byteLength(json);
  const paddedLen = Math.ceil(jsonLen / 4) * 4;
  const base = 16 + paddedLen;
  const out = Buffer.alloc(base + offset);
  // 头部 pickle：4（size pickle 载荷）+ headerBuf 长度 + 载荷长度 + 字符串长度 + 字符串
  out.writeUInt32LE(4, 0);
  out.writeUInt32LE(8 + paddedLen, 4);
  out.writeUInt32LE(4 + paddedLen, 8);
  out.writeUInt32LE(jsonLen, 12);
  out.write(json, 16, 'utf8');
  for (const file of files) {
    fs.readFileSync(file.abs).copy(out, base + file.offset);
  }
  fs.writeFileSync(outPath, out);
}

function readFileFromAsar(asarPath, rel) {
  const { header, base } = readHeader(asarPath);
  const parts = rel.split('/');
  let node = header;
  for (const part of parts) {
    if (!node.files || !node.files[part]) return null;
    node = node.files[part];
  }
  if (node.files) return null;
  const fd = fs.openSync(asarPath, 'r');
  try {
    const buf = Buffer.alloc(node.size);
    if (node.size) fs.readSync(fd, buf, 0, node.size, base + Number(node.offset));
    return buf;
  } finally {
    fs.closeSync(fd);
  }
}

module.exports = { readHeader, hasFile, readFileFromAsar, extractAll, packDir };
