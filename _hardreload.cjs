// 禁用缓存并强制重载
const http = require('http');
const crypto = require('crypto');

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

(async () => {
  const targets = await getJSON('http://127.0.0.1:9333/json');
  const page = targets.find(t => t.type === 'page');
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
    if (data.id && pending.has(data.id)) { pending.get(data.id)(data); pending.delete(data.id); return; }
    if (data.method === 'Runtime.exceptionThrown') {
      const d = data.params.exceptionDetails;
      console.log('EXCEPTION:', d.text, d.exception && d.exception.description);
    }
  });
  const send = (method, params) => new Promise((resolve) => {
    const myId = ++id;
    pending.set(myId, resolve);
    socket.write(encodeFrame(JSON.stringify({ id: myId, method, params })));
  });
  await send('Runtime.enable', {});
  await send('Network.enable', {});
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  await send('Page.enable', {});
  await send('Page.reload', { ignoreCache: true });
  await new Promise(r => setTimeout(r, 6000));
  const r = await send('Runtime.evaluate', { expression: "document.body.innerText.slice(0,120)", returnByValue: true });
  console.log('BODY:', JSON.stringify(r.result && r.result.result && r.result.result.value));
  socket.end();
  process.exit(0);
})();
