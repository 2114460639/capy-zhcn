const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { readHeader, hasFile, readFileFromAsar, extractAll, packDir } = require('./asar-tool.cjs');

const resDir = process.env.CAPY_RES_DIR || path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Capy', 'resources');
const appRoot = path.dirname(resDir);
const rendererDir = path.join(resDir, 'renderer');
const shellFile = path.join(rendererDir, '_shell.html');
const localesDir = path.join(appRoot, 'locales');
const backupDir = path.join(__dirname, 'backup-capy');
const backupShell = path.join(backupDir, '_shell.html');
const versionFile = path.join(backupDir, 'version.txt');
const scriptSrc = path.join(__dirname, 'zh-localize.js');
const scriptDst = path.join(rendererDir, 'zh-localize.js');
const mainPatchSrc = path.join(__dirname, 'zh-main-patch.js');
const pakSrc = path.join(__dirname, 'locales', 'zh-CN.pak');

const ASAR = path.join(resDir, 'app.asar');
const ASAR_BACKUP = path.join(backupDir, 'app.asar');
const PATCH_REL = 'out/main/zh-main-patch.js';
const MAIN_IMPORT = 'import "./zh-main-patch.js";\n';
// 带内容版本号，避免 Chromium 缓存旧脚本导致更新不生效
const SCRIPT_TAG = '<script src="/zh-localize.js?v=' + fs.statSync(scriptSrc).mtimeMs.toString(36) + '" defer></script>';

function asarVersion(asarPath) {
  try {
    const buf = readFileFromAsar(asarPath, 'package.json');
    return buf ? JSON.parse(buf.toString('utf8')).version || 'unknown' : 'unknown';
  } catch (e) {
    return 'unknown';
  }
}

function capyRunning() {
  try {
    const out = execSync('tasklist /FI "IMAGENAME eq Capy.exe" /NH', { encoding: 'utf8' });
    return /Capy\.exe/i.test(out);
  } catch (e) {
    return false;
  }
}

if (!fs.existsSync(shellFile)) { console.error('Capy renderer not found at ' + shellFile); process.exit(1); }
if (!fs.existsSync(scriptSrc)) { console.error('zh-localize.js missing, run: node zh-build.cjs'); process.exit(1); }
if (!fs.existsSync(mainPatchSrc)) { console.error('zh-main-patch.js missing, run: node zh-build.cjs'); process.exit(1); }
if (capyRunning()) {
  console.error('Capy 正在运行，请先完全退出（托盘图标 → 退出），再重新执行本脚本。');
  process.exit(1);
}

const version = asarVersion(ASAR);
const backedUpVersion = fs.existsSync(versionFile) ? fs.readFileSync(versionFile, 'utf8').trim() : '';
const refreshBackup = backedUpVersion !== version;

fs.mkdirSync(backupDir, { recursive: true });
if (refreshBackup) {
  const backupIsPatched = fs.existsSync(backupShell) && fs.readFileSync(backupShell, 'utf8').includes('zh-localize.js');
  if (!backupIsPatched) {
    fs.copyFileSync(shellFile, backupShell);
    console.log('backup _shell.html (version', version + ')');
  } else {
    console.log('backup kept (already patched, version', version + ')');
  }
  fs.writeFileSync(versionFile, version, 'utf8');
} else {
  console.log('backup kept (version', version + ')');
}

fs.copyFileSync(scriptSrc, scriptDst);
console.log('copied zh-localize.js ->', scriptDst);

let html = fs.readFileSync(shellFile, 'utf8');
html = html.replace(/\s*<script[^>]*src="\/zh-localize\.js[^"]*"[^>]*><\/script>/g, '');
if (!html.includes('</head>')) { console.error('no </head> in _shell.html'); process.exit(1); }
html = html.replace('</head>', SCRIPT_TAG + '</head>');
fs.writeFileSync(shellFile, html, 'utf8');
console.log('patched _shell.html');

// ---- 主进程补丁：托盘/菜单/对话框/通知 ----
const asarPatched = hasFile(readHeader(ASAR).header, PATCH_REL);
if (asarPatched && (!fs.existsSync(ASAR_BACKUP) || asarVersion(ASAR_BACKUP) !== version)) {
  // 备份缺失或版本不符：从当前已打补丁的 asar 反推出原始文件
  const tmp = path.join(backupDir, '_asar-unpatch');
  fs.rmSync(tmp, { recursive: true, force: true });
  extractAll(ASAR, tmp);
  const mainPath = path.join(tmp, 'out', 'main', 'main.js');
  const src = fs.readFileSync(mainPath, 'utf8');
  if (src.startsWith(MAIN_IMPORT)) fs.writeFileSync(mainPath, src.slice(MAIN_IMPORT.length), 'utf8');
  fs.rmSync(path.join(tmp, 'out', 'main', 'zh-main-patch.js'), { force: true });
  packDir(tmp, ASAR_BACKUP);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('reconstructed pristine app.asar backup');
} else if (!asarPatched && (!fs.existsSync(ASAR_BACKUP) || fs.statSync(ASAR_BACKUP).size !== fs.statSync(ASAR).size)) {
  fs.copyFileSync(ASAR, ASAR_BACKUP);
  console.log('backup app.asar (version', version + ')');
}

const workDir = path.join(backupDir, '_asar-work');
fs.rmSync(workDir, { recursive: true, force: true });
extractAll(fs.existsSync(ASAR_BACKUP) ? ASAR_BACKUP : ASAR, workDir);
const mainPath = path.join(workDir, 'out', 'main', 'main.js');
let mainSrc = fs.readFileSync(mainPath, 'utf8');
if (!mainSrc.startsWith(MAIN_IMPORT)) mainSrc = MAIN_IMPORT + mainSrc;
fs.writeFileSync(mainPath, mainSrc, 'utf8');
fs.copyFileSync(mainPatchSrc, path.join(workDir, PATCH_REL));
packDir(workDir, ASAR);
fs.rmSync(workDir, { recursive: true, force: true });
console.log('patched app.asar (main process: tray / menu / dialog / notification)');

// ---- Chromium 语言包：让角色菜单项与日期格式跟随简体中文 ----
if (fs.existsSync(pakSrc)) {
  const pakDst = path.join(localesDir, 'zh-CN.pak');
  if (!fs.existsSync(pakDst) || fs.statSync(pakDst).size !== fs.statSync(pakSrc).size) {
    fs.copyFileSync(pakSrc, pakDst);
    console.log('installed locales/zh-CN.pak');
  } else {
    console.log('locales/zh-CN.pak already present');
  }
  fs.writeFileSync(path.join(backupDir, 'pak-installed.txt'), 'zh-CN.pak', 'utf8');
} else {
  console.warn('locales/zh-CN.pak missing in project, skipped');
}

console.log('DONE — 请完全退出 Capy（托盘图标 → 退出）后重新打开');
