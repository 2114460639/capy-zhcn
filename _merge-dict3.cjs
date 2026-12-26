// 第三批：设置页搜索占位符
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'zh-dict.json');
const dict = JSON.parse(fs.readFileSync(file, 'utf8'));

const ADD = {
  "Search settings": "搜索设置",
  "Search shortcuts": "搜索快捷键",
  "Search models": "搜索模型",
  "Search threads": "搜索线程"
};

let added = 0;
for (const [en, zh] of Object.entries(ADD)) {
  if (!Object.prototype.hasOwnProperty.call(dict, en)) { dict[en] = zh; added++; }
}
fs.writeFileSync(file, JSON.stringify(dict, null, 2) + '\n', 'utf8');
console.log('added', added, 'entries; total', Object.keys(dict).length);
