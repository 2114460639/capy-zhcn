// 第四批：新建项目弹窗
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'zh-dict.json');
const dict = JSON.parse(fs.readFileSync(file, 'utf8'));

const ADD = {
  "Search sources": "搜索来源",
  "Where does this project live?": "这个项目放在哪里？",
  "GitHub repository": "GitHub 仓库",
  "Install the GitHub App": "安装 GitHub 应用",
  "Folder on a machine": "机器上的文件夹",
  "Git URL": "Git 地址",
  "Clone onto this PC": "克隆到此电脑",
  "Empty project": "空项目",
  "No repository yet": "暂无仓库",
  "You choose which repositories Capy can reach": "由你选择 Capy 可以访问哪些仓库",
  "Install on GitHub": "在 GitHub 上安装",
  "Access": "访问权限",
  "Icon": "图标",
  "Project name": "项目名称",
  "Type a project name": "输入项目名称",
  "Clone into": "克隆到",
  "Clone": "克隆",
  "Use Untitled project": "使用「未命名项目」"
};

let added = 0;
for (const [en, zh] of Object.entries(ADD)) {
  if (!Object.prototype.hasOwnProperty.call(dict, en)) { dict[en] = zh; added++; }
}
fs.writeFileSync(file, JSON.stringify(dict, null, 2) + '\n', 'utf8');
console.log('added', added, 'entries; total', Object.keys(dict).length);
