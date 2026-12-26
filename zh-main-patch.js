/* Capy 主进程汉化：托盘/应用菜单、右键菜单、系统对话框、通知（不改动应用逻辑） */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { app, Menu, dialog, Notification } from "electron";

if (!globalThis.__capyZhMain) {
  globalThis.__capyZhMain = true;

  const DICT = {"File":"文件","New Thread":"新建线程","Add a Computer…":"添加电脑…","Pair with Your Other Computer…":"与另一台电脑配对…","New Window":"新建窗口","New Tab":"新建标签页","Unpin Tab":"取消固定标签页","Pin Tab":"固定标签页","Copy URL":"复制网址","Reopen Closed Tab":"重新打开已关闭的标签页","Close Tab":"关闭标签页","Close Other Tabs":"关闭其他标签页","Close Window":"关闭窗口","Quit":"退出","View":"视图","Actual Size":"实际大小","Zoom In":"放大","Zoom Out":"缩小","History":"历史记录","Back":"后退","Forward":"前进","Window":"窗口","Next Tab":"下一个标签页","Previous Tab":"上一个标签页","Help":"帮助","Check for Updates":"检查更新","Preferences":"偏好设置","Needs you":"需要你处理","Unread":"未读","View all threads…":"查看所有线程…","Stop computer use":"停止电脑操作","Computer Use":"电脑操作","Permissions granted":"已授予权限","Permission needed":"需要权限","Two permissions needed":"需要两项权限","Keeping awake · recent activity":"保持唤醒 · 最近有活动","Untitled thread":"未命名线程","No Guesses Found":"未找到拼写建议","Copy Link":"复制链接","Open in Capy browser":"在 Capy 浏览器中打开","Restart Now":"立即重启","Later":"稍后","Cancel":"取消","Relaunch Capy":"重新启动 Capy","Show logs":"查看日志","Continue":"继续","Reload window":"重新加载窗口","Keep waiting":"继续等待","Remove Pairing":"移除配对","Move to Applications":"移到应用程序","Not Now":"暂不","Lower Protection":"降低保护级别","Reset Trust":"重置信任","Allow Captain":"允许队长","An update check is already running":"正在检查更新","Could not check for updates":"无法检查更新","Free up space, then check for updates again":"请释放空间后重新检查更新","A new update is ready to install":"新版本已就绪，可以安装","{appName} version {version} has been downloaded and will be automatically installed on exit":"已下载 {appName} {version}，退出后将自动安装","Capy is not responding":"Capy 无响应","Capy's window failed to start":"Capy 窗口启动失败","Capy hit an internal error":"Capy 发生内部错误","Capy changed on disk":"Capy 文件已在磁盘上变更","The window stopped answering. You can keep waiting or reload it.":"窗口已停止响应。你可以继续等待，或重新加载窗口。","Capy's files were replaced or removed while it was running, so some pages can't load. Relaunch Capy to continue.":"Capy 运行期间其文件被替换或删除，部分页面无法加载。请重新启动 Capy 继续。","Threads will run here without a grant signed by one of your devices.":"线程将在此运行，无需你的任一设备签发的授权。","Threads without a valid grant will run here and be recorded, not refused.":"没有有效授权的线程仍会在此运行并被记录，不会被拒绝。","Choose where Capy creates worktrees":"选择 Capy 创建工作树的文件夹"};

  // 带变量的文案：$1 为捕获组；函数形式可继续查词典
  const PATTERNS = [
    [/^Quit (.+)$/, (m) => "退出 " + m[1]],
    [/^Stop · (.+)$/, (m) => "停止 · " + m[1]],
    [/^Tab (\d+)$/, (m) => "标签页 " + m[1]],
    [/^Grant (.+)$/, (m) => "授予 " + m[1]],
    [/^Keeping awake · (\d+) workspaces? running$/, (m) =>
      m[1] === "1" ? "保持唤醒 · 1 个工作区运行中" : "保持唤醒 · " + m[1] + " 个工作区运行中"],
    [/^A new version of (.+) is ready to install$/, (m) => m[1] + " 新版本已就绪，可以安装"],
    [/^A new version of (.+) is downloading$/, (m) => "正在下载 " + m[1] + " 新版本"],
    [/^You're using the latest version of (.+)$/, (m) => "你正在使用最新版 " + m[1]],
    [/^(.+) does not update itself in this install$/, (m) => "此安装方式下 " + m[1] + " 不会自动更新"],
    [/^Version (.+) installs when the app restarts$/, (m) => "版本 " + m[1] + " 将在应用重启后安装"],
    [/^Current version: (.+)\. Updates come from the package that installed (.+)$/, (m) =>
      "当前版本：" + m[1] + "。更新由安装 " + m[2] + " 的软件包提供"],
    [/^Current version: (.+)\. Run the AppImage file directly to get automatic updates$/, (m) =>
      "当前版本：" + m[1] + "。直接运行 AppImage 文件即可获得自动更新"],
    [/^Current version: (.+)$/, (m) => "当前版本：" + m[1]],
    [/^Not enough disk space to update \(needs (\d+) MB\)$/, (m) => "磁盘空间不足，无法更新（需要 " + m[1] + " MB）"],
    [/^(.+) keeps running in the tray$/, (m) => m[1] + " 仍在托盘运行"],
    [/^Threads can still use this (.+)\. Quit from the tray menu\.$/, (m) => "线程仍可使用此 " + m[1] + "。请从托盘菜单退出。"],
    [/^Remove this pairing from this (.+)\?$/, (m) => "要从此 " + m[1] + " 移除此配对吗？"],
    [/^This (.+) holds a pairing for (.+), which isn't in your organization list\. Removing it forgets the pairing on this (.+) only\.$/, (m) =>
      "此 " + m[1] + " 持有 " + m[2] + " 的配对，但该组织不在你的组织列表中。移除后只会在本 " + m[3] + " 上忘记该配对。"],
    [/^Lower this (.+)'s protection\?$/, (m) => "要降低此 " + m[1] + " 的保护级别吗？"],
    [/^Reset trust on this (.+)\?$/, (m) => "要重置此 " + m[1] + " 的信任状态吗？"],
    [/^Let a Captain run threads on this (.+)\?$/, (m) => "允许队长在此 " + m[1] + " 上运行线程吗？"],
    [/^Protection moves from (.+?) to (.+)\. (.+)$/, (m) => "保护级别将从 " + m[1] + " 变为 " + m[2] + "。" + tr(m[3])],
    [/^Its trust state was removed or changed outside Capy\. Resetting accepts this (.+)'s current trust state and keeps protection where Capy last saw it\. Check your devices and standing grants afterwards\. Lowering protection later needs this (.+) online\.$/, (m) =>
      "它的信任状态已在 Capy 之外被移除或更改。重置会接受此 " + m[1] + " 当前的信任状态，并把保护级别保持在 Capy 最后一次看到的位置。之后请检查你的设备和长期授权。以后要降低保护级别，需要此 " + m[2] + " 在线。"],
    [/^The preload script failed: (.+)$/, (m) => "预加载脚本失败：" + m[1]],
    [/^Move (.+) to Applications\?$/, (m) => "将 " + m[1] + " 移到「应用程序」？"]
  ];

  function tr(value) {
    if (typeof value !== "string" || value === "") return value;
    if (Object.prototype.hasOwnProperty.call(DICT, value)) return DICT[value];
    const collapsed = value.replace(/\s+/g, " ").trim();
    if (Object.prototype.hasOwnProperty.call(DICT, collapsed)) return DICT[collapsed];
    for (const [re, apply] of PATTERNS) {
      const m = re.exec(collapsed);
      if (m) return apply(m);
    }
    return value;
  }

  // 排查用：CAPY_ZH_DEBUG=1 时把实际进入菜单的文案写到临时目录
  function debugMenuLog(template) {
    if (process.env.CAPY_ZH_DEBUG !== "1") return;
    try {
      const labels = [];
      (function walk(items) {
        for (const item of items) {
          if (!item || typeof item !== "object") continue;
          if (typeof item.label === "string") labels.push(item.label);
          if (Array.isArray(item.submenu)) walk(item.submenu);
        }
      })(template);
      let locale = "unknown";
      try { locale = app.getLocale(); } catch (e) {}
      fs.appendFileSync(
        path.join(os.tmpdir(), "capy-zh-main.log"),
        JSON.stringify({ locale, labels }) + "\n"
      );
    } catch (error) {
      console.error("[zh-main] debug log failed:", error);
    }
  }

  function translateTemplate(template) {
    if (!Array.isArray(template)) return template;
    return template.map((item) => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return item;
      if (item.constructor && item.constructor.name === "MenuItem") return item;
      const next = { ...item };
      if (typeof next.label === "string") next.label = tr(next.label);
      if (typeof next.sublabel === "string") next.sublabel = tr(next.sublabel);
      if (Array.isArray(next.submenu)) next.submenu = translateTemplate(next.submenu);
      return next;
    });
  }

  // 让 Chromium 加载 locales/zh-CN.pak：角色菜单项（复制/粘贴/全屏等）与系统文案随之中文
  try {
    if (!process.argv.some((arg) => arg.startsWith("--lang"))) {
      app.commandLine.appendSwitch("lang", "zh-CN");
      app.commandLine.appendSwitch("accept-lang", "zh-CN");
    }
  } catch (error) {
    console.error("[zh-main] lang switch failed:", error);
  }

  try {
    const originalBuild = Menu.buildFromTemplate;
    if (typeof originalBuild === "function") {
      Menu.buildFromTemplate = function (template) {
        const translated = translateTemplate(template);
        debugMenuLog(translated);
        return originalBuild.call(this, translated);
      };
    }
  } catch (error) {
    console.error("[zh-main] menu patch failed:", error);
  }

  function translateDialogOptions(options) {
    if (!options || typeof options !== "object") return options;
    const next = { ...options };
    if (typeof next.title === "string") next.title = tr(next.title);
    if (typeof next.message === "string") next.message = tr(next.message);
    if (typeof next.detail === "string") next.detail = tr(next.detail);
    if (typeof next.checkboxLabel === "string") next.checkboxLabel = tr(next.checkboxLabel);
    if (Array.isArray(next.buttons)) next.buttons = next.buttons.map((b) => (typeof b === "string" ? tr(b) : b));
    return next;
  }

  function patchDialogMethod(name, pickIndex) {
    const original = dialog[name];
    if (typeof original !== "function") return;
    dialog[name] = function (...args) {
      try {
        const index = pickIndex(args);
        if (index >= 0) args[index] = translateDialogOptions(args[index]);
      } catch (error) {
        console.error("[zh-main] dialog patch failed:", error);
      }
      return original.apply(this, args);
    };
  }

  // showMessageBox(options) / showMessageBox(window, options)
  patchDialogMethod("showMessageBox", (args) => (args.length > 1 ? 1 : 0));
  patchDialogMethod("showMessageBoxSync", (args) => (args.length > 1 ? 1 : 0));
  patchDialogMethod("showOpenDialog", (args) => (args.length > 1 ? 1 : 0));
  patchDialogMethod("showSaveDialog", (args) => (args.length > 1 ? 1 : 0));

  try {
    const originalErrorBox = dialog.showErrorBox;
    if (typeof originalErrorBox === "function") {
      dialog.showErrorBox = function (title, content) {
        return originalErrorBox.call(this, tr(title), tr(content));
      };
    }
  } catch (error) {
    console.error("[zh-main] error box patch failed:", error);
  }

  try {
    const proto = Notification.prototype;
    const originalShow = proto.show;
    if (typeof originalShow === "function") {
      proto.show = function () {
        try {
          this.title = tr(this.title);
          this.body = tr(this.body);
        } catch (error) {
          console.error("[zh-main] notification patch failed:", error);
        }
        return originalShow.apply(this, arguments);
      };
    }
  } catch (error) {
    console.error("[zh-main] notification patch failed:", error);
  }
}
