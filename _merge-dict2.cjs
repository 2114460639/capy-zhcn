// 第二批：属性文案、快捷键命令名、议题状态等
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'zh-dict.json');
const dict = JSON.parse(fs.readFileSync(file, 'utf8'));

const ADD = {
  // 通用属性
  "Edit sidebar pages": "编辑侧边栏页面",
  "Start Capy at login": "登录时启动 Capy",
  "Show Capy in the system tray": "在系统托盘显示 Capy",
  "Change profile picture": "更换头像",
  "Copy user ID": "复制用户 ID",
  "GitHub actions": "GitHub 操作",
  "Audit events": "审计事件",
  "Referral kickback qualification": "推荐返利资格",
  "Preview completion sound": "试听完成提示音",
  "Upload custom sound": "上传自定义声音",
  "Slack direct messages": "Slack 私信",
  "Email payment receipts": "通过邮件发送付款收据",
  "Change organization image": "更换组织图片",
  "Copy organization ID": "复制组织 ID",
  "Allow private work": "允许私有工作",
  "Merge-conflict max thread age in days": "合并冲突线程最大天数",
  "Bot list source": "机器人列表来源",
  "Review tier mode": "审查层级模式",
  "Desktop app": "桌面应用",

  // 组织用量 / 动态的筛选与图表
  "Period": "周期",
  "Measure": "度量",
  "Breakdown": "细分",
  "Breakdown view": "细分视图",
  "Sort threads": "排序线程",
  "Range": "范围",
  "Machine": "机器",
  "Machine filter": "机器筛选",
  "Project filter": "项目筛选",
  "Member filter": "成员筛选",
  "Activity totals": "活动总计",
  "Chart": "图表",
  "Split": "拆分",

  // 快捷键里的命令名
  "Open command menu": "打开命令菜单",
  "Open settings": "打开设置",
  "Next match": "下一个匹配项",
  "Open in editor": "在编辑器中打开",
  "Search files": "搜索文件",
  "Toggle sidebar": "切换侧边栏",
  "Previous sidebar thread": "侧边栏上一个线程",
  "Next sidebar thread": "侧边栏下一个线程",
  "Next unread Captain or thread": "下一个未读队长或线程",
  "Mark as unread": "标记为未读",
  "Delete": "删除",
  "Stop run": "停止运行",
  "Voice input": "语音输入",
  "Focus composer": "聚焦输入框",
  "Toggle pane": "切换窗格",
  "Open browser": "打开浏览器",
  "Open diffs": "打开差异",
  "Focus terminal": "聚焦终端",
  "New terminal": "新建终端",
  "Save file": "保存文件",
  "Previous thread tab": "上一个线程标签页",
  "Next thread tab": "下一个线程标签页",
  "Change status": "更改状态",
  "Change assignees": "更改负责人",
  "Change labels": "更改标签",
  "New tab": "新建标签页",
  "Close tab": "关闭标签页",
  "Close other tabs": "关闭其他标签页",
  "Reopen closed tab": "重新打开关闭的标签页",
  "Pin tab": "固定标签页",
  "Next tab": "下一个标签页",
  "Previous tab": "上一个标签页",
  "Jump to tab 1–9": "跳转到标签页 1–9",
  "Thread menu open": "线程菜单打开时",

  // 议题状态与标签
  "Needs you": "需要你处理",
  "In progress": "进行中",
  "Done": "已完成",
  "No labels yet": "暂无标签",
  "Add one here, or create one from an issue's label picker": "在此添加，或从议题的标签选择器中创建",
  "Add label": "添加标签",

  // 推荐
  "No rewards or applied credits yet": "暂无奖励或已使用额度"
};

let added = 0;
for (const [en, zh] of Object.entries(ADD)) {
  if (!Object.prototype.hasOwnProperty.call(dict, en)) { dict[en] = zh; added++; }
}
fs.writeFileSync(file, JSON.stringify(dict, null, 2) + '\n', 'utf8');
console.log('added', added, 'entries; total', Object.keys(dict).length);
