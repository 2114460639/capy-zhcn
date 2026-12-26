const fs = require('fs');
const path = require('path');

const tpl = fs.readFileSync(path.join(__dirname, 'zh-localize.template.js'), 'utf8');
const dict = JSON.parse(fs.readFileSync(path.join(__dirname, 'zh-dict.json'), 'utf8'));
const out = tpl.replace('__DICT__', JSON.stringify(dict, null, 0));
fs.writeFileSync(path.join(__dirname, 'zh-localize.js'), out, 'utf8');
console.log('built zh-localize.js | dict entries:', Object.keys(dict).length, '| size:', out.length);

const mainTpl = fs.readFileSync(path.join(__dirname, 'zh-main.template.js'), 'utf8');
const mainDict = JSON.parse(fs.readFileSync(path.join(__dirname, 'zh-main.dict.json'), 'utf8'));
const mainOut = mainTpl.replace('__DICT__', JSON.stringify(mainDict, null, 0));
fs.writeFileSync(path.join(__dirname, 'zh-main-patch.js'), mainOut, 'utf8');
console.log('built zh-main-patch.js | dict entries:', Object.keys(mainDict).length, '| size:', mainOut.length);
