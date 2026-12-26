const fs = require('fs');
const path = require('path');

const root = process.argv[2] || 'C:/Users/Administrator/AppData/Local/Programs/Capy/resources/renderer';
const outFile = process.argv[3] || path.join(__dirname, 'candidates.json');

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(js|html)$/.test(e.name)) files.push(p);
  }
})(root);

const counts = new Map();

function isCandidate(s) {
  if (!/[A-Za-z]/.test(s)) return false;
  if (/[<>{}]/.test(s)) return false;
  if (/^(https?:|\/|\.\/|#|data:)/.test(s)) return false;
  if (/\.(js|css|png|svg|woff2?|ico|webp|json|html)$/i.test(s)) return false;
  if (/^#[0-9a-f]{3,8}$/i.test(s)) return false;
  if (/^[a-z0-9-]+$/.test(s)) return false;               // css class / id / kebab
  if (/^[A-Za-z0-9_$.]+$/.test(s) && !/^[A-Z][a-z]{2,}$/.test(s)) return false;  // identifier / dotted（保留单词式标签）
  if (/[=;()[\]]/.test(s)) return false;
  if (/\s{2,}/.test(s)) return false;
  if (s.trim() !== s) return false;
  const words = s.split(/\s+/);
  if (words.length > 12) return false;
  // 全小写（无任何大写字母）的多词串：多为 Tailwind 类名 / 语法高亮作用域
  if (!/[A-Z]/.test(s)) return false;
  // TextMate 作用域：形如 "markup.bold markup.italic"、"source.cs meta.class"
  if (/\b(markup|source|meta|entity|support|storage|keyword|constant|variable|string|punctuation|comment)\./.test(s)) return false;
  // CSS 工具类：全由小写短词组成且带连字符
  if (/^[a-z][a-z0-9-]*(\s+[a-z][a-z0-9-]*)+$/.test(s)) return false;
  // 类名混排（如 "flex flex-col gap-2"）里出现 flex/grid/p-/m-/text-/bg- 等
  if (/\b(flex|grid|gap-\d|p[xytblr]?-\d|m[xytblr]?-\d|text-[a-z]|bg-[a-z]|w-\d|h-\d|items-|justify-|rounded|absolute|relative|inset-\d|truncate)\b/.test(s) && !/[.,!?]/.test(s)) return false;
  if (!/^[A-Z0-9"“'(]/.test(s) && words.length < 3) return false;  // 小写单词多为 key
  return true;
}

function scanStrings(src, cb) {
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      let j = i + 1;
      let out = '';
      let ok = true;
      while (j < n) {
        const c = src[j];
        if (c === '\\') { out += src[j + 1] || ''; j += 2; continue; }
        if (c === quote) break;
        if (c === '\n') { ok = false; break; }
        out += c;
        j++;
        if (out.length > 200) { ok = false; break; }
      }
      if (ok && j < n) cb(out);
      i = j + 1;
      continue;
    }
    i++;
  }
}

for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  scanStrings(src, (s) => {
    if (!isCandidate(s)) return;
    counts.set(s, (counts.get(s) || 0) + 1);
  });
}

const rows = [...counts.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([s, c]) => ({ s, c }));

fs.writeFileSync(outFile, JSON.stringify(rows, null, 1), 'utf8');
console.log('files:', files.length, 'candidates:', rows.length);
console.log(rows.slice(0, 120).map(r => r.c + '\t' + r.s).join('\n'));
