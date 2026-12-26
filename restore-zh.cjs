const fs = require('fs');
const path = require('path');

const resDir = process.env.CAPY_RES_DIR || path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Capy', 'resources');
const appRoot = path.dirname(resDir);
const rendererDir = path.join(resDir, 'renderer');
const shellFile = path.join(rendererDir, '_shell.html');
const scriptDst = path.join(rendererDir, 'zh-localize.js');
const backupDir = path.join(__dirname, 'backup-capy');
const backupShell = path.join(backupDir, '_shell.html');
const backupAsar = path.join(backupDir, 'app.asar');
const asarPath = path.join(resDir, 'app.asar');
const pakDst = path.join(appRoot, 'locales', 'zh-CN.pak');
const pakMarker = path.join(backupDir, 'pak-installed.txt');

if (!fs.existsSync(backupShell)) { console.error('备份不存在：' + backupShell); process.exit(1); }
fs.copyFileSync(backupShell, shellFile);
console.log('restored _shell.html');
if (fs.existsSync(scriptDst)) { fs.unlinkSync(scriptDst); console.log('removed zh-localize.js'); }

if (fs.existsSync(backupAsar)) {
  fs.copyFileSync(backupAsar, asarPath);
  console.log('restored app.asar');
} else {
  console.log('app.asar 备份不存在，跳过（主进程补丁可能仍在）');
}

if (fs.existsSync(pakMarker) && fs.existsSync(pakDst)) {
  fs.unlinkSync(pakDst);
  console.log('removed locales/zh-CN.pak');
}

console.log('DONE — 请完全退出 Capy 后重新打开');
