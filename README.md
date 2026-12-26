# Capy 桌面版 · 简体中文界面翻译层

**不改应用逻辑的界面汉化**，分两层：

- **渲染层**（思路与 `freecode-zh` 相同）：向 `_shell.html` 注入 DOM 翻译脚本，按词典精确替换界面文案，代码、对话正文、终端输出一律不动。
- **主进程层**：在 `app.asar` 的 `main.js` 前插入一个补丁模块，包装托盘/应用菜单、右键菜单、系统对话框、通知的文案，并让 Chromium 加载 `locales/zh-CN.pak`（角色菜单项、日期格式随之中文）。

当前适配 **Capy 桌面版 0.14.0**（Electron 45.3.3，Windows 实测）。非官方社区方案，与 Capy / Scrapybara 官方无关。

---

## 这是什么

Capy 桌面版是 Electron 应用：界面是本地 `resources/renderer` 下的 React 单页应用，通过自定义协议 `capy://app` 加载，主进程打包在 `resources/app.asar` 里。

渲染层只在 `_shell.html` 的 `</head>` 前注入

```html
<script src="/zh-localize.js" defer></script>
```

页面自己的 CSP 是 `script-src 'self'`，同源外部脚本可以直接加载，不需要改打包的 JS。

主进程层解包 `app.asar`、在 `out/main/main.js` 顶部加一行 `import "./zh-main-patch.js";`、把补丁模块放进 `out/main/`，再原样重打包；同时把与 Electron 45.3.3 匹配的官方 `zh-CN.pak` 放进 `locales/`。原始 `app.asar` 会完整备份到 `backup-capy/app.asar`。

| 会翻译 | 不会翻译 |
| --- | --- |
| 侧边栏、队长/线程、新建线程页、设置页、按钮、菜单、开关、下拉项、状态提示、输入框 placeholder / aria-label / title；托盘菜单、应用菜单、右键菜单、系统对话框、通知 | 对话正文、代码块、diff、终端、Markdown、输入框已输入内容、项目名/人名/模型名/主题名、线程标题 |

## 目录结构

```text
capy-zh/
├─ dict-base.json            # 渲染层底稿词典：批量收录的全量词条（8524 条）
├─ zh-dict.json              # 渲染层人工校订词典：优先于底稿（1249 条）
├─ dict-override.json        # 渲染层质量修正层：优先级最高（160 条）
├─ zh-localize.template.js   # 渲染层模板（占位符 __DICT__）
├─ zh-localize.js            # 渲染层构建产物，安装时复制到应用目录
├─ zh-main.dict.json         # 主进程词典：托盘/菜单/对话框/通知（当前 60+ 条）
├─ zh-main.template.js       # 主进程补丁模板（占位符 __DICT__）
├─ zh-main-patch.js          # 主进程补丁构建产物，安装时打进 app.asar
├─ asar-tool.cjs             # 极简 asar 读写（解包 / 重打包，无第三方依赖）
├─ locales/zh-CN.pak         # Electron 45.3.3 官方简体中文语言包
├─ zh-build.cjs              # 三层词典合并 + 模板 → zh-localize.js / zh-main-patch.js
├─ install-zh.cjs            # 备份并注入渲染层、重打 app.asar、安装语言包
├─ restore-zh.cjs            # 从 backup-capy/ 还原全部改动
├─ check-status.cjs          # 自检（两层补丁 + 语言包）与词典覆盖率
├─ extract-candidates.cjs    # 从应用 JS 包中扫描英文文案候选
├─ filter-candidates.cjs     # 过滤噪声，输出 candidates-ui.json
├─ _scan-settings.cjs        # 维护用：遍历设置页各子路由，导出仍为英文的文案
├─ _shot.cjs                 # 维护用：逐个打开设置页并截图
└─ backup-capy/              # 安装后生成：原始 _shell.html / app.asar + 版本号
```

## 安装

要求：已安装 Capy 桌面版；Node.js 18+（脚本无任何 npm 依赖）。

```bash
node zh-build.cjs       # 可选，仓库已附带构建好的两个产物
node install-zh.cjs     # 安装：渲染层注入 + app.asar 重打包 + 语言包
```

安装会替换 `resources/app.asar`，所以**必须先完全退出 Capy**（托盘图标右键 → 退出，或任务管理器结束所有 `Capy.exe`）。脚本会检测到 Capy 仍在运行时直接退出，不会强行结束进程。只关窗口不够，Capy 默认会留在托盘。

安装目录默认是 `%LOCALAPPDATA%\Programs\Capy\resources`；装在别处时先设置环境变量：

```powershell
$env:CAPY_RES_DIR='D:\path\to\Capy\resources'
```

## 还原

```bash
node restore-zh.cjs
```

会把 `backup-capy\_shell.html` 和 `backup-capy\app.asar` 还原回应用目录，删除 `zh-localize.js` 与本方案安装的 `locales/zh-CN.pak`，然后重启 Capy。

## 词典分层

渲染层词典由三个 JSON 按顺序合并而成，后者覆盖前者，`zh-build.cjs` 构建时拍平成一份 `DICT`：

| 文件 | 条数 | 定位 |
| --- | --- | --- |
| `dict-base.json` | 8524 | 批量机器翻译的底稿，覆盖面最广，个别术语有误译 |
| `zh-dict.json` | 1249 | 人工校订的手写词条，覆盖常见界面 |
| `dict-override.json` | 160 | 质量修正层，专修底稿里的机翻事故，优先级最高 |

合并后共 8675 条。底稿里把 `Flash` 译成「闪存」、`Grok` 译成「格洛克」、`Ollama Cloud` 译成「奥拉马云」这类问题，都在 `dict-override.json` 里恢复为原文；改一条只需加一行，不必翻动 8000 多条底稿。

## 词典怎么工作

- **只翻译外壳**：文本节点必须落在 `button`、`[role=…]`、`label`、标题、`nav`、`aside`、`a[href]` 等语义元素内，或命中少量白名单（`SAFE_ANYWHERE`）；`pre`、`code`、`textarea`、`input`、`contenteditable`、`.monaco-editor`、`.xterm`、Markdown/Prose 区域一律跳过。
- **设置页整页翻译**：`/settings/*` 路由没有用户内容，该路由下所有非跳过区域都按界面文案处理，`aria-label` / `title` 也一并翻译。
- **动态文案**：`5 minutes`、`0 of 4`、`3 threads`、`3m ago` 这类用正则处理；`Edit shortcut for …`、`Actions for …`、`Threads from …`、`Sort by …` 这类带变量的属性用回调规则翻译；日期（`Dec 26, 10:19 PM`、`Nov 27 – Dec 26`、`Dec 2026`）会转成中文格式。
- **持续生效**：`MutationObserver` 监听后续渲染的新节点，React 重渲染后会自动重新翻译。

## 主进程怎么汉化

`zh-main-patch.js` 在 `main.js` 求值前运行，只做四件事：

1. `app.commandLine.appendSwitch("lang", "zh-CN")`：让 Chromium 用 `locales/zh-CN.pak`，角色菜单项（复制/粘贴/全选/全屏/最小化等）由 Electron 自动本地化。
2. 包装 `Menu.buildFromTemplate`：递归翻译模板里的 `label` / `sublabel`，托盘菜单、应用菜单、右键菜单都走这个入口；线程标题等用户内容查不到词典，保持原样。
3. 包装 `dialog.showMessageBox` / `showMessageBoxSync` / `showOpenDialog` / `showSaveDialog` / `showErrorBox`：翻译 `message`、`detail`、`buttons`、`title`。
4. 包装 `Notification.prototype.show`：翻译标题与正文（包括渲染页发来的通知）。

文案来源是 `zh-main.dict.json`（精确匹配）+ 模板里的 `PATTERNS`（`Quit Capy`、`Tab 3`、`Keep awake · 2 workspaces running` 这类带变量的文案）。

排查用：以 `CAPY_ZH_DEBUG=1` 启动 Capy，会把每次进入菜单的文案与实际 locale 追加到 `%TEMP%\capy-zh-main.log`：

```powershell
$env:CAPY_ZH_DEBUG='1'; Start-Process "$env:LOCALAPPDATA\Programs\Capy\Capy.exe"
Get-Content "$env:TEMP\capy-zh-main.log" -Tail 3
```

补充主进程词条后，同样执行 `node zh-build.cjs && node install-zh.cjs`（需先退出 Capy）。

## 继续补充词条

设置页推荐用扫描脚本定位缺口（需要以调试端口启动 Capy）：

```powershell
Start-Process "$env:LOCALAPPDATA\Programs\Capy\Capy.exe" -ArgumentList "--remote-debugging-port=9333"
node _scan-settings.cjs general appearance notifications shortcuts models org/billing
node _shot.cjs appearance shortcuts models
```

`_scan-settings.cjs` 会点击设置侧边栏逐个路由，把**仍然显示为英文**的文本与属性写入 `settings-scan.json`；`_shot.cjs` 输出对应截图，方便确认排版。

其他页面用源码扫描：

```bash
node extract-candidates.cjs    # 扫描 resources/renderer 下所有 JS，生成 candidates.json
node filter-candidates.cjs     # 过滤 Tailwind/语法高亮噪声，生成 candidates-ui.json
node check-status.cjs --list 200   # 列出出现频率最高、但词典还没收录的文案
```

把需要的条目加进 `dict-override.json`（键为界面英文原文，值为中文）。单条修正放这里最省事——它在合并时优先级最高，不会被底稿或手写层覆盖；成批新增的日常词条也可以放 `zh-dict.json`。然后：

```bash
node zh-build.cjs && node install-zh.cjs
```

重启 Capy 生效。

## 已知限制

- **设置页已全覆盖**（通用 / 外观 / 个人资料 / 安全 / 推荐 / 实验 / 通知 / 快捷键 / 模型 / 项目 / MCP / 集成 / 云凭据 / API / 设备 / 导入 / 指令 / 技能 / 线程 / Git / 审查 / 组织各页），保留英文的只有品牌名（GitHub、Slack、Linear、Google Cloud 等）、模型名、主题名、邮箱/ID 与代码预览。
- **深层页面覆盖不全**：线程对话内的工具状态、Issues / PR 详情等仍有英文；按上面的流程补词条即可。
- **应用更新会覆盖**：Capy 更新会重写 `resources/renderer`、`resources/app.asar` 与 `locales/`，更新后重新运行 `node install-zh.cjs` 即可。脚本会识别新的未打补丁 asar 并自动刷新 `backup-capy/` 里的原始备份，不会把旧补丁当成原始文件。
- **主进程只覆盖显式文案**：渲染页里由 HTML 直接生成的原生右键菜单（拼写建议、复制链接等）已覆盖；应用以后新增的托盘项、对话框需要补 `zh-main.dict.json`。
- 词典精确匹配，应用改文案后旧条目会失效，新文案需要重新收录。

## 隐私

所有脚本只在本机读写 Capy 安装目录与仓库目录，不联网、不上传任何数据。`backup-capy/` 只存在于你自己电脑上，且被 `.gitignore` 忽略。

## License

MIT
