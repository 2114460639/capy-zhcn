// 遍历 Capy 设置页各子路由，导出仍然显示为英文的界面文案
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');

function getJSON(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

function wsConnect(wsUrl) {
  return new Promise((resolve, reject) => {
    const u = new URL(wsUrl);
    const key = crypto.randomBytes(16).toString('base64');
    const req = http.request({
      host: u.hostname, port: u.port, path: u.pathname + u.search,
      headers: { Connection: 'Upgrade', Upgrade: 'websocket', 'Sec-WebSocket-Key': key, 'Sec-WebSocket-Version': '13' }
    });
    req.on('upgrade', (res, socket) => resolve(socket));
    req.on('error', reject);
    req.end();
  });
}

function encodeFrame(text) {
  const payload = Buffer.from(text, 'utf8');
  const len = payload.length;
  let header;
  if (len < 126) { header = Buffer.alloc(6); header[1] = 0x80 | len; }
  else if (len < 65536) { header = Buffer.alloc(8); header[1] = 0x80 | 126; header.writeUInt16BE(len, 2); }
  else { header = Buffer.alloc(14); header[1] = 0x80 | 127; header.writeBigUInt64BE(BigInt(len), 2); }
  header[0] = 0x81;
  const mask = crypto.randomBytes(4);
  mask.copy(header, header.length - 4);
  const masked = Buffer.alloc(len);
  for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i % 4];
  return Buffer.concat([header, masked]);
}

function readFrames(socket, onMessage) {
  let buf = Buffer.alloc(0);
  socket.on('data', (chunk) => {
    buf = Buffer.concat([buf, chunk]);
    while (buf.length >= 2) {
      const fin = (buf[0] & 0x80) !== 0;
      const opcode = buf[0] & 0x0f;
      let len = buf[1] & 0x7f;
      let off = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
      if (buf.length < off + len) return;
      const payload = buf.slice(off, off + len);
      buf = buf.slice(off + len);
      if (opcode === 1 || opcode === 0) onMessage(payload.toString('utf8'), fin);
      if (opcode === 8) socket.end();
    }
  });
}

const COLLECT = `
(function () {
  var SKIP = 'pre, code, kbd, samp, textarea, input, [contenteditable], [role="textbox"], .cm-editor, .cm-content, .monaco-editor, .xterm, [class*="markdown"], [class*="prose"]';
  var out = { texts: [], attrs: [] };
  var seen = {};
  function visible(el) {
    var r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    var st = getComputedStyle(el);
    return st.visibility !== 'hidden' && st.display !== 'none' && st.opacity !== '0';
  }
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var n;
  while ((n = walker.nextNode())) {
    var p = n.parentElement;
    if (!p || p.closest(SKIP) || p.closest('script, style')) continue;
    var core = n.nodeValue.replace(/\\s+/g, ' ').trim();
    if (!core || core.length < 2) continue;
    if (!/[A-Za-z]/.test(core) || /[\\u4e00-\\u9fa5]/.test(core)) continue;
    if (!visible(p)) continue;
    if (seen[core]) continue;
    seen[core] = 1;
    out.texts.push(core);
  }
  document.querySelectorAll('[placeholder],[aria-label],[title],[aria-placeholder]').forEach(function (el) {
    ['placeholder', 'aria-placeholder', 'aria-label', 'title'].forEach(function (a) {
      var v = el.getAttribute(a);
      if (!v) return;
      v = v.replace(/\\s+/g, ' ').trim();
      if (!v || !/[A-Za-z]/.test(v) || /[\\u4e00-\\u9fa5]/.test(v)) return;
      if (el.closest(SKIP)) return;
      if (seen['@' + v]) return;
      seen['@' + v] = 1;
      out.attrs.push(a + '=' + v);
    });
  });
  out.path = location.pathname;
  out.nav = Array.from(document.querySelectorAll('a[href^="/settings"], a[href^="capy://app/settings"]')).map(function (a) {
    return (a.getAttribute('href') || '').replace('capy://app', '') + ' | ' + (a.textContent || '').replace(/\\s+/g, ' ').trim();
  });
  return out;
})()
`;

const ROUTES = process.argv.slice(2);

(async () => {
  const targets = await getJSON('http://127.0.0.1:9333/json');
  const page = targets.find(t => t.type === 'page');
  if (!page) { console.log('no page target'); process.exit(1); }
  const socket = await wsConnect(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  let fragments = '';
  readFrames(socket, (msg, fin) => {
    fragments += msg;
    if (!fin) return;
    let data;
    try { data = JSON.parse(fragments); } catch (e) { fragments = ''; return; }
    fragments = '';
    if (data.id && pending.has(data.id)) { pending.get(data.id)(data); pending.delete(data.id); }
  });
  const send = (method, params) => new Promise((resolve) => {
    const myId = ++id;
    pending.set(myId, resolve);
    socket.write(encodeFrame(JSON.stringify({ id: myId, method, params })));
  });

  await send('Page.enable', {});
  const result = {};

  async function collect() {
    const r = await send('Runtime.evaluate', { expression: COLLECT, returnByValue: true, awaitPromise: true });
    return r.result && r.result.result && r.result.result.value;
  }

  if (ROUTES.length === 0) {
    const cur = await collect();
    console.log(JSON.stringify(cur, null, 1));
    socket.end();
    process.exit(0);
  }

  for (const route of ROUTES) {
    const clickExpr = `(function(){var a=document.querySelector('a[href="/settings/${route}"]');if(!a)return 'no-link';a.click();return 'ok';})()`;
    const cr = await send('Runtime.evaluate', { expression: clickExpr, returnByValue: true });
    const clickRes = cr.result && cr.result.result && cr.result.result.value;
    await new Promise(r => setTimeout(r, 2200));
    result[route] = await collect();
    console.error('scanned', route, clickRes, result[route] ? result[route].path : 'null', result[route] ? result[route].texts.length : 0);
  }
  fs.writeFileSync('D:\\capy-zh\\settings-scan.json', JSON.stringify(result, null, 1), 'utf8');
  console.log('written settings-scan.json');
  socket.end();
  process.exit(0);
})();
