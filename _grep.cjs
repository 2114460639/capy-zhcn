// 在 main.js 中定位关键 API 与字面量
const fs = require('fs');
const file = process.argv[2];
const src = fs.readFileSync(file, 'utf8');

const patterns = [
  'new Tray', 'setToolTip', 'setContextMenu', 'buildFromTemplate',
  'setApplicationMenu', 'showMessageBox', 'showErrorBox', 'showOpenDialog',
  'Notification', 'popUpContextMenu', 'Tray'
];

for (const p of patterns) {
  let idx = 0;
  let count = 0;
  const snippets = [];
  while ((idx = src.indexOf(p, idx)) !== -1 && count < 6) {
    count++;
    const start = Math.max(0, idx - 160);
    const end = Math.min(src.length, idx + 200);
    snippets.push(src.slice(start, end).replace(/\s+/g, ' '));
    idx += p.length;
  }
  if (count) {
    console.log('\n=== ' + p + ' (' + count + '+) ===');
    snippets.forEach(s => console.log('  …' + s + '…'));
  }
}
