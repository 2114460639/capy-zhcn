const fs = require('fs');
const path = require('path');
const { readHeader, hasFile } = require('./asar-tool.cjs');

const resDir = process.env.CAPY_RES_DIR || path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Capy', 'resources');
const appRoot = path.dirname(resDir);
const rendererDir = path.join(resDir, 'renderer');
const shellFile = path.join(rendererDir, '_shell.html');
const scriptDst = path.join(rendererDir, 'zh-localize.js');
const dict = JSON.parse(fs.readFileSync(path.join(__dirname, 'zh-dict.json'), 'utf8'));
const mainDict = JSON.parse(fs.readFileSync(path.join(__dirname, 'zh-main.dict.json'), 'utf8'));

const installed = fs.existsSync(shellFile) && fs.readFileSync(shellFile, 'utf8').includes('/zh-localize.js');
const asarPath = path.join(resDir, 'app.asar');
let mainInstalled = false;
try {
  mainInstalled = hasFile(readHeader(asarPath).header, 'out/main/zh-main-patch.js');
} catch (e) {
  mainInstalled = false;
}
const pak = path.join(appRoot, 'locales', 'zh-CN.pak');

console.log('应用目录:', resDir);
console.log('_shell.html 已注入:', installed ? '是' : '否');
console.log('zh-localize.js 已部署:', fs.existsSync(scriptDst) ? '是' : '否');
console.log('app.asar 主进程补丁:', mainInstalled ? '是' : '否');
console.log('locales/zh-CN.pak:', fs.existsSync(pak) ? '是' : '否');
console.log('渲染层词典条目:', Object.keys(dict).length, '| 主进程词典条目:', Object.keys(mainDict).length);

const candFile = path.join(__dirname, 'candidates.json');
if (!fs.existsSync(candFile)) { console.log('（无 candidates.json，跳过覆盖率统计：先运行 node extract-candidates.cjs）'); process.exit(0); }
const cands = JSON.parse(fs.readFileSync(candFile, 'utf8'));
const miss = cands.filter(c => !Object.prototype.hasOwnProperty.call(dict, c.s));
console.log('候选文案:', cands.length, '| 已覆盖:', cands.length - miss.length, '| 未覆盖:', miss.length);

if (process.argv.includes('--list')) {
  const n = Number(process.argv[process.argv.indexOf('--list') + 1]) || 200;
  console.log('\n未覆盖候选（按出现次数）:');
  console.log(miss.slice(0, n).map(c => c.c + '\t' + c.s).join('\n'));
}
