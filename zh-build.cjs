const fs = require('fs');
const path = require('path');

const p = (f) => path.join(__dirname, f);
const readJson = (f) => JSON.parse(fs.readFileSync(p(f), 'utf8'));

// 三层合并，后者覆盖前者：
//   1. dict-base.json      批量机器翻译的底稿（覆盖最广，质量参差）
//   2. zh-dict.json        人工校订的手写词条
//   3. dict-override.json  质量修正层（最高优先，专门修机翻事故）
const base = readJson('dict-base.json');
const manual = readJson('zh-dict.json');
const override = readJson('dict-override.json');
const dict = Object.assign(Object.create(null), base, manual, override);

const tpl = fs.readFileSync(p('zh-localize.template.js'), 'utf8');
const out = tpl.replace('__DICT__', JSON.stringify(dict));
fs.writeFileSync(p('zh-localize.js'), out, 'utf8');
console.log(
  'built zh-localize.js | base ' + Object.keys(base).length +
  ' | manual ' + Object.keys(manual).length +
  ' | override ' + Object.keys(override).length +
  ' | total ' + Object.keys(dict).length +
  ' | size ' + out.length
);

const mainTpl = fs.readFileSync(p('zh-main.template.js'), 'utf8');
const mainDict = readJson('zh-main.dict.json');
const mainOut = mainTpl.replace('__DICT__', JSON.stringify(mainDict, null, 0));
fs.writeFileSync(p('zh-main-patch.js'), mainOut, 'utf8');
console.log('built zh-main-patch.js | dict entries:', Object.keys(mainDict).length, '| size:', mainOut.length);
