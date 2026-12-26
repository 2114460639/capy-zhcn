/* Capy 简体中文界面翻译层（运行时 DOM 翻译，不改动应用逻辑） */
(function () {
  'use strict';
  if (window.__capyZhLoaded) return;
  window.__capyZhLoaded = true;

  var DICT = {"Captains":"队长","New Captain":"新建队长","Captain settings":"队长设置","Captain created":"队长已创建","Captain only":"仅队长","Promote to Captain":"升级为队长","Crew size":"团队规模","Crew usage unavailable":"团队用量不可用","Threads":"线程","New thread":"新建线程","New side thread":"新建侧线程","Side thread":"侧线程","Side threads":"侧线程","Untitled thread":"未命名线程","Untitled subagent":"未命名子代理","Search threads":"搜索线程","Recent threads":"最近的线程","No thread":"无线程","This thread":"当前线程","Open thread":"打开线程","Delete thread":"删除线程","Archive thread":"归档线程","Thread options":"线程选项","Thread actions":"线程操作","Thread menu open":"线程菜单已打开","Unlink thread":"取消关联线程","Thread grant":"线程授权","Loading threads":"正在加载线程","Projects":"项目","New project":"新建项目","Create project":"创建项目","Add project":"添加项目","All projects":"所有项目","No project":"未选择项目","No projects yet":"还没有项目","Search projects":"搜索项目","Find project":"查找项目","Choose a project":"选择项目","Project default":"项目默认","Project access":"项目访问权限","Project created":"项目已创建","Project deleted":"项目已删除","Deleted project":"已删除的项目","Unknown project":"未知项目","Loading project":"正在加载项目","Loading projects":"正在加载项目","Settings":"设置","Open settings":"打开设置","Settings scope":"设置范围","Appearance":"外观","Members":"成员","Billing":"账单","Instructions":"指令","Integrations":"集成","Automations":"自动化","Notifications":"通知","Shortcuts":"快捷键","Privacy":"隐私","Security":"安全","Models":"模型","Skills":"技能","Plugins":"插件","Explore":"探索","Review":"审查","Inbox":"收件箱","Activity":"动态","Account":"账户","Usage":"用量","Plan":"套餐","Upgrade":"升级","Docs":"文档","Drive":"云盘","Dashboard":"仪表盘","Can't connect":"无法连接","Connecting…":"正在连接…","Connecting...":"正在连接…","Connected":"已连接","Offline":"离线","Online":"在线","Edit":"编辑","Loading":"加载中","Loading account":"正在加载账户",", / for commands, @ for context":"；/ 查看命令，@ 添加上下文","Split":"分屏","General":"通用","Profile":"个人资料","Referrals":"推荐","Experiments":"实验功能","Projects & setup":"项目与初始化","MCP & plugins":"MCP 与插件","Cloud credentials":"云凭据","Devices":"设备","Agent":"代理","Git & pull requests":"Git 与拉取请求","Repositories":"仓库","Agent config":"代理配置","Organization":"组织","Identity & access":"身份与访问","Issue states":"Issue 状态","Docks":"Dock","Audit log":"审计日志","Interface":"界面","Input":"输入","Sidebar pages":"侧边栏页面","Choose which pages show in the sidebar":"选择侧边栏显示哪些页面","Sidebar layout":"侧边栏布局","Hybrid shows Captains above threads, Split shows one at a time":"混合模式把队长显示在线程上方，分屏模式一次只显示一个","Hybrid":"混合","Pages at top":"页面置顶","List pages like Issues and Pull requests above Captains and threads":"把 Issues 和拉取请求等页面列在队长和线程上方","Open PR links in":"PR 链接打开位置","Where pull request references in chats and issues open":"聊天和 Issues 中的 PR 引用在哪里打开","Switch to existing tab":"切换到已有标签页","Focus the existing tab of a thread, issue, or pull request when you open it again":"再次打开线程、Issue 或 PR 时，聚焦已有的标签页","Open preview links in":"预览链接打开位置","Where a preview link opens on a plain click; modifier clicks always use the system browser":"普通点击时预览链接在哪里打开；按住修饰键点击始终使用系统浏览器","Thread pane":"线程面板","Open external links in":"外部链接打开位置","Capy links like pull requests stay in the app; outside a thread, the system browser opens":"PR 等 Capy 链接留在应用内；在线程之外则用系统浏览器打开","System browser":"系统浏览器","Open files in":"文件打开方式","Editor for threads on this PC, cloud machine files open in the pane":"本机线程使用的编辑器，云设备文件在面板中打开","Choose an editor":"选择编辑器","Search engine":"搜索引擎","The engine the browser omnibox searches with":"浏览器地址栏使用的搜索引擎","Start at login":"登录时启动","Start Capy when you sign in":"登录系统时启动 Capy","Show in system tray":"在系统托盘显示","Keep Capy in the system tray; closing the window hides it instead of quitting":"让 Capy 常驻系统托盘；关闭窗口时隐藏而不退出","System tray organization":"系统托盘所属组织","Which organization's threads the tray menu follows":"托盘菜单跟随哪个组织的线程","Last used":"上次使用","Enter behavior":"回车行为","What pressing Enter does mid-run; Newline keeps ⌘/Ctrl+Enter and ⌥/Alt+Enter sends":"运行中按 Enter 的行为；选择“换行”时，⌘/Ctrl+Enter 与 ⌥/Alt+Enter 发送","Steer":"引导","⌘/Ctrl+Enter behavior":"⌘/Ctrl+Enter 行为","What pressing ⌘/Ctrl+Enter does mid-run":"运行中按 ⌘/Ctrl+Enter 的行为","Interrupt":"中断","⌥/Alt+Enter behavior":"⌥/Alt+Enter 行为","What pressing ⌥/Alt+Enter does mid-run":"运行中按 ⌥/Alt+Enter 的行为","Queue":"排队","Microphone":"麦克风","Used for voice input on this device":"此设备语音输入使用的麦克风","System default":"系统默认","Newline":"换行","Ask anything":"随便问","Ask anything, / for commands, @ for context":"随便问；/ 查看命令，@ 添加上下文","Ask Capy to build or fix something":"让 Capy 构建或修复点什么","Runs a crew of threads for you":"为你运行一组线程","Start without a project":"不选项目直接开始","Create a Captain":"创建队长","Message delivered.":"消息已送达。","Message delivered":"消息已送达","Message delivered to the user.":"消息已送达用户。","Message delivered with 1 file.":"消息已送达，含 1 个文件。","The answer did not send":"回答未能发送","Could not send message":"无法发送消息","Send answers":"发送回答","Hold to talk":"按住说话","Voice input":"语音输入","Processing voice input":"正在处理语音输入","Switch model":"切换模型","Search models":"搜索模型","No models found":"未找到模型","Use a different model":"换一个模型","Switch to a free model":"切换到免费模型","Fast mode":"快速模式","Pro mode":"专业模式","Flex mode":"弹性模式","Reasoning":"推理","Context":"上下文","Add to favorites":"添加到收藏","Remove from favorites":"取消收藏","Featured":"精选","By provider":"按提供商","Input per 1M":"输入 / 百万 token","Output per 1M":"输出 / 百万 token","Free":"免费","High":"高","Medium":"中","Low":"低","No limit":"不限额","Compact at":"压缩阈值","Concurrent subagents":"并发子代理","Configured model":"已配置模型","Switch now":"立即切换","Copied":"已复制","Finish setting up":"完成初始设置","Connect GitHub":"连接 GitHub","Ship your first PR":"提交你的第一个 PR","Set up environment":"配置环境","Connect Slack or Linear":"连接 Slack 或 Linear","Set up":"设置","Setting up":"正在设置","Start building":"开始构建","Try now":"立即试用","Get started":"开始使用","Got it":"知道了","Not now":"暂不","Continue":"继续","Cancel":"取消","Save":"保存","Delete":"删除","Remove":"移除","Rename":"重命名","Create":"创建","Done":"完成","Close":"关闭","Open":"打开","Retry":"重试","Refresh":"刷新","Reload":"重新加载","Paste":"粘贴","Apply":"应用","Confirm":"确认","Dismiss":"忽略","Learn more":"了解更多","Manage":"管理","Configure":"配置","Enable":"启用","Disable":"禁用","Connect":"连接","Disconnect":"断开连接","Install":"安装","Upload":"上传","Download":"下载","Export":"导出","Import":"导入","Select":"选择","Filter":"筛选","Sort":"排序","Show":"显示","Hide":"隐藏","Group by":"分组方式","Try again":"重试","Try again in a moment":"请稍后重试","Check again":"重新检查","Check your connection and try again":"检查网络连接后重试","Retry loading":"重新加载","Load more":"加载更多","Loading more":"正在加载更多","Show more":"展开更多","Show less":"收起","Expand all":"全部展开","Collapse all":"全部收起","Search repositories":"搜索仓库","All repositories":"所有仓库","No repositories match":"没有匹配的仓库","No repositories yet":"还没有仓库","Loading repositories":"正在加载仓库","Add connection":"添加连接","Connection help":"连接帮助","Connected workspaces":"已连接的工作区","Test connection":"测试连接","Not connected":"未连接","Never connected":"从未连接","Needs connection":"需要连接","Reconnect needed":"需要重新连接","Reconnect required":"需要重新连接","Access updated":"访问权限已更新","Allow access":"允许访问","Grant access":"授予访问权限","Only you":"仅自己","Only specific people":"仅指定的人","Available to":"可见范围","Visible to":"可见范围","Everyone in organization":"组织内所有人","Private threads only":"仅私有线程","Private work":"私有工作","Read-only":"只读","This file is read-only":"此文件为只读","Copy link":"复制链接","Link copied":"链接已复制","Could not copy link":"无法复制链接","Could not copy the link":"无法复制链接","Copy URL":"复制链接","Copy code":"复制代码","Could not copy":"无法复制","Could not copy path":"无法复制路径","Path copied":"路径已复制","Copy to Drive":"复制到云盘","Select all":"全选","Clear search":"清除搜索","Clear filters":"清除筛选","Close search":"关闭搜索","Close panel":"关闭面板","Close tab":"关闭标签页","Close find":"关闭查找","Close pull request":"关闭 PR","Open in new tab":"在新标签页打开","Open in new window":"在新窗口打开","Open in editor":"在编辑器中打开","New tab":"新建标签页","Next tab":"下一个标签页","Previous tab":"上一个标签页","New terminal":"新建终端","Find member":"查找成员","Find in checks":"在检查中查找","Next match":"下一个匹配","Next page":"下一页","Previous page":"上一页","More actions":"更多操作","Turn on":"开启","Turn off":"关闭","Turned off":"已关闭","Turning on":"正在开启","Turn on for everyone":"为所有人开启","Turn off for everyone":"为所有人关闭","Hand over":"移交","Take over":"接管","Move to":"移动到","Move to cloud":"移至云端","Mark as read":"标为已读","Mark as unread":"标为未读","Mark all as read":"全部标为已读","Could not mark as read":"无法标为已读","Could not mark as unread":"无法标为未读","Discard changes":"放弃更改","Discard unsaved changes?":"放弃未保存的更改？","Unsaved changes":"未保存的更改","This change was not saved":"此更改未保存","Your draft was kept":"你的草稿已保留","Draft text unavailable":"草稿文本不可用","Edit comment":"编辑评论","Edit description":"编辑描述","Edit instruction":"编辑指令","Add instruction":"添加指令","Add a description":"添加描述","Add rule":"添加规则","Add plugin":"添加插件","Add passkey":"添加通行密钥","Add a passkey":"添加通行密钥","Add people":"添加成员","Add domain":"添加域名","Add target":"添加目标","Add subscriber":"添加订阅者","Add balance":"充值","Add credits":"添加额度","Add environment variables":"添加环境变量","Add ignore paths":"添加忽略路径","Add to chat":"添加到对话","Add a dock":"添加 Dock","Invite members":"邀请成员","Change status":"更改状态","Change labels":"更改标签","Change assignees":"更改负责人","Change plan":"更改套餐","Change email":"更改邮箱","Create API key":"创建 API 密钥","Create service user":"创建服务账号","Create dock pool":"创建 Dock 池","Create or join organization":"创建或加入组织","Remove limit":"移除限制","Remove condition":"移除条件","Remove all limits":"移除所有限制","Rename folder":"重命名文件夹","Delete folder":"删除文件夹","Folder name":"文件夹名称","New folder":"新建文件夹","No folders":"无文件夹","No folders yet":"还没有文件夹","No folders match":"没有匹配的文件夹","Search folders":"搜索文件夹","Search files":"搜索文件","Search tags":"搜索标签","Search skills":"搜索技能","Search issues":"搜索问题","New skill":"新建技能","New issue":"新建问题","New automation":"新建自动化","New pull request":"新建 PR","Open pull request":"打开 PR","Open diffs":"打开差异","Run now":"立即运行","Manual run":"手动运行","Stop run":"停止运行","Automation disabled":"自动化已关闭","Automate this skill":"自动化此技能","Due date":"截止日期","Issue title":"问题标题","Needs you":"需要你处理","Needs attention":"需要关注","Needs you, the run waits on this":"需要你处理，运行正在等待","Update needs you":"更新需要你处理","In progress":"进行中","In use":"使用中","Ready for review":"待审查","Waiting on checks":"等待检查","Waiting for your passkey":"等待你的通行密钥","Check passed":"检查通过","Check failed":"检查失败","Check completed":"检查完成","Checks passed and the review has no open findings":"检查通过，审查没有未解决的问题","No checks yet":"还没有检查","Not checked":"未检查","Not read yet":"尚未读取","Not ready":"未就绪","Not set":"未设置","Not linked":"未关联","Not added":"未添加","Not built":"未构建","Not reached":"未达到","Not working":"无法工作","Not available yet":"暂不可用","Not supported!":"不支持！","Coming soon":"即将推出","Starting soon":"即将开始","Update needed":"需要更新","Update required":"需要更新","Something went wrong":"出了点问题","Unknown error":"未知错误","Invalid input":"输入无效","Invalid Date":"日期无效","File not found":"文件未找到","File unavailable":"文件不可用","Files unavailable":"文件不可用","Loading file":"正在加载文件","Loading files":"正在加载文件","Loading diff":"正在加载差异","Loading context":"正在加载上下文","Loading limits":"正在加载限额","Loading billing":"正在加载账单","Loading artifact":"正在加载产物","Loading plugin":"正在加载插件","Loading connections":"正在加载连接","Loading API keys":"正在加载 API 密钥","Loading labels":"正在加载标签","Loading automations":"正在加载自动化","Load more files":"加载更多文件","Diff unavailable":"差异不可用","Preview unavailable":"预览不可用","Opening preview":"正在打开预览","View rendered":"查看渲染结果","Viewing stopped":"已停止查看","Upload failed":"上传失败","Upload aborted":"上传已取消","Could not save file":"无法保存文件","Could not save the image":"无法保存图片","Could not save appearance":"无法保存外观设置","Could not save the setting":"无法保存设置","Could not save the server":"无法保存服务器","Could not save the setup":"无法保存配置","Could not delete":"无法删除","Could not retry":"无法重试","Could not enable":"无法启用","Could not disable":"无法禁用","Could not decline":"无法拒绝","Could not subscribe":"无法订阅","Could not unsubscribe":"无法取消订阅","Could not create the project":"无法创建项目","Could not create the organization":"无法创建组织","Could not restore the project":"无法恢复项目","Could not load this pull request":"无法加载此 PR","Could not read the file":"无法读取文件","Could not read the image":"无法读取图片","Could not open the folder picker":"无法打开文件夹选择器","Could not start the Slack connection":"无法启动 Slack 连接","Could not change the status":"无法更改状态","Could not change the priority":"无法更改优先级","Could not turn on push on this device":"无法在此设备上开启推送","Could not adjust the image":"无法调整图片","Couldn't connect":"无法连接","Request aborted":"请求已中止","Timed out":"已超时","Forbidden operation":"禁止的操作","Blocked by your organization":"被你的组织阻止","Sign in":"登录","Sign up":"注册","Sign out":"退出登录","Log out":"退出登录","Back to sign in":"返回登录","Return to sign in":"返回登录","Sign in with GitHub":"使用 GitHub 登录","Sign in with single sign-on":"使用单点登录","Sign in with SSO to reconnect":"使用 SSO 登录以重新连接","Signed in as":"当前登录身份","Switch account":"切换账户","Your account":"你的账户","Signing you in to the preview":"正在登录预览","Check your email":"查看你的邮箱","Two-step verification":"两步验证","Two-step verification required":"需要两步验证","Require a passkey to sign in":"登录需要通行密钥","Save your recovery codes":"保存你的恢复码","Single sign-on":"单点登录","Organization name":"组织名称","Org default":"组织默认","Use org default":"使用组织默认","Use Capy default":"使用 Capy 默认","Organization default":"组织默认","Your organization":"你的组织","Your organizations didn't load":"你的组织未能加载","No organization selected":"未选择组织","This organization":"此组织","Organization is unavailable":"组织不可用","Organization access lost":"组织访问权限已丢失","Only organization admins can change this":"只有组织管理员可以更改此项","Former member":"前成员","Service user":"服务账号","Service account":"服务账号","API key":"API 密钥","API keys":"API 密钥","Client ID":"客户端 ID","Client secret":"客户端密钥","OAuth client":"OAuth 客户端","OAuth client ID":"OAuth 客户端 ID","OAuth client secret":"OAuth 客户端密钥","Authentication headers":"认证请求头","Request headers":"请求头","Webhook URL":"Webhook 地址","Issuer URL":"签发方地址","SSO URL":"SSO 地址","Vault address":"Vault 地址","Role ARN":"角色 ARN","Tenant ID":"租户 ID","Name ID format":"名称 ID 格式","Capy credits":"Capy 额度","Use Capy credits":"使用 Capy 额度","Usage balance":"用量余额","No usage this period":"本期无用量","View billing":"查看账单","Next bill $":"下期账单 $","Choose a plan":"选择套餐","See plans":"查看套餐","Current plan":"当前套餐","Cancel plan":"取消套餐","Out of usage":"用量已用完","Used up":"已用完","Event limit":"事件上限","No cap":"不设上限","How usage counts":"用量如何计算","Est. API value":"预估 API 价值","Billed by Capy":"由 Capy 计费","Payment secured via Stripe":"通过 Stripe 安全支付","Your subscription":"你的订阅","Your comp already covers this tier":"你的补偿额度已覆盖此档位","Included in comp":"已包含在补偿中","Agent hours":"代理小时数","Machine minutes":"设备分钟数","Machine limit reached":"已达设备上限","Docks need a paid plan":"Dock 需要付费套餐","Docks are turned off for this organization":"此组织已关闭 Dock","Pull requests":"拉取请求","Pull request":"拉取请求","PR author":"PR 作者","PR state":"PR 状态","PR #":"PR 编号","PRs merged":"已合并 PR","Squash and merge":"压缩并合并","Squash-merges into develop":"压缩合并到 develop","Merge conflicts with the base branch":"与基础分支存在合并冲突","Base branch":"基础分支","Branch copied":"分支已复制","Could not copy branch":"无法复制分支","Pull request is not open":"PR 未处于打开状态","No pull requests yet":"还没有 PR","Code review":"代码审查","Capy Review":"Capy 审查","Same as first review":"与首次审查相同","Your drive":"你的云盘","Capy Drive":"Capy 云盘","Capy Drive is full":"Capy 云盘已满","Open in Drive":"在云盘中打开","Drive unavailable":"云盘不可用","Loading drives":"正在加载云盘","Shared file":"共享文件","Your devices":"你的设备","This device":"此设备","This browser":"此浏览器","Pair a device":"配对新设备","Machines and phones":"电脑与手机","Device access":"设备访问权限","Device name":"设备名称","Device offline":"设备离线","Primary machine":"主设备","Other machines":"其他设备","Cloud machine":"云设备","Machine size":"设备规格","Machine asleep":"设备休眠中","Machine stopped":"设备已停止","Machine unavailable":"设备不可用","Machine state unavailable":"设备状态不可用","Machine is unreachable":"无法连接设备","No machine yet":"还没有设备","Wake machine":"唤醒设备","Waking machine":"正在唤醒设备","Phone asleep":"手机休眠中","Loading devices":"正在加载设备","Could not load devices":"无法加载设备","Desktop app":"桌面应用","Desktop tray":"桌面托盘","Desktop menu":"桌面菜单","Open desktop app":"打开桌面应用","Install on another account":"在其他账户上安装","Winding down":"正在收尾","Working directory":"工作目录","Current checkout":"当前检出","Core conventions":"核心约定","Environment variables":"环境变量","Danger zone":"危险操作区","Deep links":"深度链接","Import your history":"导入你的历史记录","Importing sessions":"正在导入会话","Wrap lines":"自动换行","Display options":"显示选项","Zoom in":"放大","Zoom out":"缩小","Back to files":"返回文件","Back to Capy":"返回 Capy","Chat with Capy":"与 Capy 对话","Trust Capy":"信任 Capy","Without Capy":"不使用 Capy","Nothing changes until you approve":"在你批准前不会有任何更改","Ran a script":"已运行脚本","Ran tests":"已运行测试","Running tests":"正在运行测试","Looked up tool docs":"已查阅工具文档","Title instructions":"标题规则","Updated at":"更新时间","Source file":"源文件","Applies to":"适用于","Available in every project, or only in one":"在所有项目可用，或仅在某个项目可用","Allowed model ids must be distinct":"允许的模型 ID 不能重复","Expires after 15 minutes, refreshed by Capy":"15 分钟后过期，由 Capy 刷新","Per-script timeout overrides in seconds. Omit to use the defaults.":"按脚本覆盖超时时间（秒）。留空则使用默认值。","Hooks that run after a tool executes, keyed by tool name.":"工具执行后运行的钩子，按工具名索引。","Short imperative description of the task.":"用一句话描述任务（祈使句）。","Daily standup digest":"每日站会摘要","Morning standup digest":"早间站会摘要","Feedback loops":"反馈循环","Browser intake":"浏览器接入","No skills":"暂无技能","No tags yet":"还没有标签","No builds yet":"还没有构建","Recently updated":"最近更新","No results":"无结果","No results found":"未找到结果","No matches":"无匹配","Try another word or clear the search":"换个关键词或清除搜索","Command menu":"命令菜单","Search":"搜索","Close sidebar":"关闭侧边栏","Back":"后退","Forward":"前进","Tabs":"标签页","Agent settings":"代理设置","Review settings":"审查设置","Organization settings":"组织设置","Resize sidebar":"调整侧边栏宽度","Models view":"模型视图","Actions for Capy credits":"Capy 额度的操作","Model":"模型","Palette":"调色板","Pick accent color":"选择强调色","Pick background color":"选择背景色","Pick foreground color":"选择前景色","Upload dashboard background":"上传仪表盘背景","Code preview":"代码预览","Add comment":"添加评论","Allow subscriptions under zero data retention models only":"仅在零数据保留模型下允许订阅","Allow custom keys under zero data retention models only":"仅在零数据保留模型下允许自定义密钥","Mode":"模式","System":"跟随系统","Light":"浅色","Dark":"深色","Appearance sync":"外观同步","Changes apply across your devices":"更改会应用到你的所有设备","Synced":"已同步","Theme":"主题","Editing creates your own copy of Capy":"编辑会创建你自己的 Capy 副本","Create theme":"创建主题","Your themes":"你的主题","Submit your themes to Explore and follow their review":"将你的主题提交到探索，并跟踪审核进度","Colors":"颜色","Accent":"强调色","Background":"背景","Foreground":"前景","Advanced colors":"高级颜色","Dashboard background":"仪表盘背景","Custom image or gif for home dashboard":"首页仪表盘的自定义图片或 GIF","Background effect":"背景效果","Dither":"抖动","Account wallpapers":"账户壁纸","Synced to every device you sign in on":"同步到你登录的每台设备","Save current":"保存当前","No wallpapers yet, save the current one or add one from Explore":"还没有壁纸，保存当前壁纸或从探索中添加","Chat":"对话","Chat text size":"对话文字大小","Text size in conversations, their code blocks, and the message box":"对话、代码块和消息框中的文字大小","Default":"默认","Code":"代码","Code font size":"代码字号","Text size in diffs, files, the terminal, and chat code at the default chat text size":"差异、文件、终端以及默认字号下对话代码的文字大小","Diff view":"差异视图","How code changes render in threads":"线程中代码更改的呈现方式","Unified":"合并","Diff colors":"差异颜色","Blue/orange is the accessible alternative for red-green color blindness":"蓝/橙是红绿色盲的无障碍替代方案","Red/green":"红/绿","Markdown view":"Markdown 视图","How markdown files open in pull requests and thread diffs":"Markdown 文件在拉取请求和线程差异中的打开方式","Preview":"预览","Hidden in pull requests":"在拉取请求中隐藏","Greyed out and left out of the line count":"置灰且不计入行数","Profile picture":"头像","Shown across your account":"显示在你的整个账户中","Name":"名称","Shown to teammates":"对团队成员可见","Email":"邮箱","Shown to teammates and used to sign in":"对团队成员可见，并用于登录","Change":"更改","User ID":"用户 ID","For support and API requests":"用于支持与 API 请求","Delete account":"删除账户","Permanently revoke your access to Capy":"永久撤销你对 Capy 的访问权限","How you confirm it's you when you sign in":"登录时如何验证你的身份","Sign-in methods":"登录方式","Email code":"邮箱验证码","Password":"密码","Set password":"设置密码","A second step after a password or email-code sign-in, and a passkey sign-in covers both steps":"密码或邮箱验证码登录后的第二步验证；使用通行密钥登录则同时完成两步","Turn on to ask for a passkey, an authenticator code or a recovery code after a password or email code":"开启后，在密码或邮箱验证码之后要求提供通行密钥、验证器代码或恢复代码","Authenticator app":"验证器应用","Set up when you turn on two-step verification, with an app like 1Password or Google Authenticator":"开启两步验证时设置，可使用 1Password 或 Google Authenticator 等应用","Recovery codes":"恢复代码","Available once two-step verification is on":"开启两步验证后可用","Passkeys":"通行密钥","No passkeys":"暂无通行密钥","Sign in with Face ID, Touch ID, Windows Hello or a security key, and with two-step verification on, a passkey also works as the second step":"使用 Face ID、Touch ID、Windows Hello 或安全密钥登录；开启两步验证后，通行密钥也可作为第二步","Add a passkey to turn this on":"添加通行密钥以开启此功能","You and each referee earn up to $500 in credits after their first full-price payment":"你和每位被推荐人在其首次全价付款后最多可获得 500 美元额度","Available after a full-price payment in any organization you belong to":"在你所属的任一组织完成全价付款后可用","Invite by email":"通过邮箱邀请","Referred":"已推荐","Earned":"已获得","Balance":"余额","Apply credits":"使用额度","Monthly referral kickback":"月度推荐返利","10 qualified referrals permanently unlock 1% of referred customers' subscription and credit-purchase cash collected":"10 位合格推荐人可永久解锁被推荐客户订阅及额度购买实收金额的 1%","Kickback unlock":"返利解锁","A referee qualifies after their first full-price payment":"被推荐人完成首次全价付款后即合格","10 more to unlock":"还需 10 位即可解锁","History":"历史记录","Date":"日期","Entry":"条目","Amount":"金额","Try features before they ship":"抢先体验未发布的功能","You":"你","Org":"组织","Available to you":"对你可用","Each one is off until you turn it on":"在你开启前，每项功能都处于关闭状态","Review telemetry":"审查遥测","Capy's review checks the endpoints and services a pull request touches against live telemetry and notes whether production degrades when it merges.":"Capy 的审查会用实时遥测检查拉取请求涉及的端点和服务，并标注合并后生产环境是否出现退化。","Off":"关闭","How Capy reaches you when a thread comes back":"线程返回时 Capy 如何通知你","Email preferences":"邮件偏好","Marketing, account, and billing email":"营销、账户和账单邮件","Notify me when a thread":"当线程出现以下情况时通知我","Desktop app applies to this device only, link your Slack account to get direct messages":"桌面应用仅对当前设备生效，关联 Slack 账户可接收私信","Link account":"关联账户","Event":"事件","Mentioned you":"提到了你","Failed":"失败","Pull request merged":"拉取请求已合并","Review finished":"审查完成","When Capy finishes reviewing a pull request you authored":"当 Capy 完成对你撰写的拉取请求的审查时","For threads started from":"对于从以下来源发起的线程","Origin":"来源","Web and desktop":"网页与桌面","Started by Capy":"由 Capy 发起","System notifications":"系统通知","Show a system notification when a thread finishes or needs you":"线程完成或需要你时显示系统通知","Completion sound":"完成提示音","Plays when a thread finishes or needs you":"线程完成或需要你时播放","None":"无","Sound volume":"音量","How loud the completion sound plays on this device":"此设备上完成提示音的音量","Custom sound":"自定义声音","Your own clip, up to 2 MB":"你自己的音频片段，最大 2 MB","Test notification":"测试通知","Ring this device the way a finished thread would":"按线程完成时的方式提醒此设备","Send test notification":"发送测试通知","Subscriptions":"订阅","Subscribed threads and Captains stay in your sidebar and notify you":"已订阅的线程和队长会保留在侧边栏并通知你","Subscribe when you write":"当我发言时自动订阅","When you write in a thread or Captain you are not subscribed to":"当你在未订阅的线程或队长中发言时","Ask":"询问","Reset all":"全部重置","Behavior":"行为","Voice input shortcut":"语音输入快捷键","Hold the shortcut while you talk, release to insert the text":"说话时按住快捷键，松开即插入文字","Command":"命令","Keybinding":"快捷键","When":"生效条件","Always":"始终","Find in chat":"在对话中查找","Chat or diff shown":"显示对话或差异时","Find in diff":"在差异中查找","Diff viewer focused":"差异查看器聚焦时","Find bar open":"查找栏打开时","Command menu open":"命令菜单打开时","Sidebar and lists":"侧边栏与列表","Switch Captains and Threads":"切换队长与线程","Outside dialogs and menus, not typing":"不在对话框和菜单中、未在输入时","Jump to sidebar thread 1–9":"跳转到侧边栏线程 1–9","Not typing":"未在输入时","Next item in list":"列表中的下一项","List focused, not typing":"列表聚焦且未在输入时","Previous item in list":"列表中的上一项","Select item in list":"选择列表项","Archive or unarchive":"归档或取消归档","Settle or un-settle":"定稿或取消定稿","Thread or folder menu open":"线程或文件夹菜单打开时","Thread":"线程","Composer or thread body focused":"输入框或线程正文聚焦时","Upload attachment":"上传附件","Switch to favorite model 1–9":"切换到收藏的模型 1–9","Composer focused":"输入框聚焦时","Open model picker":"打开模型选择器","Comment on selected text":"对选中文字评论","Message text selected":"选中消息文字时","Allow request":"允许请求","Access request waiting, not typing":"有访问请求等待且未在输入时","Submit request":"提交请求","Request form waiting":"请求表单等待中","Panes":"窗格","Toggle pane full screen":"切换窗格全屏","Pane open, outside other fields and guests":"窗格打开且不在其他字段和访客中","Focus next pane":"聚焦下一个窗格","Thread with two or more panes shown, outside dialogs":"显示两个或更多窗格的线程且不在对话框中","Focus previous pane":"聚焦上一个窗格","Find in terminal":"在终端中查找","Terminal focused":"终端聚焦时","Copy preview image":"复制预览图片","Image preview focused":"图片预览聚焦时","Download preview image":"下载预览图片","Annotate preview":"标注预览","Browser preview or its annotation stage focused":"浏览器预览或其标注区聚焦时","Send media comments":"发送媒体评论","Media comments queued, not typing":"有待发送的媒体评论且未在输入时","Back to opening tab":"返回起始标签页","Tab opened from another tab, not typing":"从其他标签页打开且未在输入时","Pull requests and issues":"拉取请求与议题","Copy pull request link":"复制拉取请求链接","Pull request page open":"拉取请求页面打开时","Show pull request overview":"显示拉取请求概览","Pull request open, not typing":"拉取请求打开且未在输入时","Show pull request guide":"显示拉取请求指南","Show pull request diff":"显示拉取请求差异","Issue or new issue focused, not typing or selecting text":"议题或新建议题聚焦且未在输入或选择文字时","Change priority":"更改优先级","Next issue that needs you":"下一个需要你的议题","Captain thread open, outside dialogs":"队长线程打开且不在对话框中","Open in GitHub":"在 GitHub 中打开","Pull request, Pulls row, or thread shown, not typing":"显示拉取请求、Pulls 行或线程且未在输入时","Desktop":"桌面","Connections":"连接","Catalog":"目录","For each model, a thread runs on the first subscription or key below that serves it":"对于每个模型，线程会使用下方第一个提供该模型的订阅或密钥","Your connections":"你的连接","Threads you own run on these first, in this order. Limits show what is left.":"你拥有的线程优先按此顺序使用这些连接。限额显示剩余量。","No connections":"暂无连接","Organization connections":"组织连接","Every member's threads use these after their own, in this order":"每位成员的线程在用自己的连接之后，按此顺序使用这些","Connection":"连接","Serves models nothing else serves, from your organization's balance":"提供其他连接都不提供的模型，费用从组织余额扣除","How threads use these":"线程如何使用这些连接","For threads you own":"对于你拥有的线程","Spread usage across my subscriptions":"在多个订阅间分摊用量","Threads move between subscriptions that serve the same model, keeping each thread on one while its cache is warm":"线程会在提供同一模型的订阅之间移动，缓存热时每个线程保持在同一个订阅上","Default models":"默认模型","Used when nobody picks a model":"无人选择模型时使用","Web":"网页","Set by your pick in the home composer":"由你在首页输入框中的选择决定","Used for threads you start from Slack":"用于你从 Slack 发起的线程","Used for threads started from Linear issues":"用于从 Linear 议题发起的线程","Used when no web or Slack default applies, and for service users":"在没有网页或 Slack 默认设置时使用，也用于服务用户","When a subscription or key runs out":"当订阅或密钥用尽时","What a thread does when the subscription or key serving its model is out of usage":"当提供其模型的订阅或密钥用量耗尽时线程的行为","The thread uses the next subscription or key and says so, and asks before Capy credits, in every thread":"线程会使用下一个订阅或密钥并加以说明，在使用 Capy 额度前会询问，适用于所有线程","Ask before Capy credits":"使用 Capy 额度前询问","When included usage runs out":"当包含用量用尽时","What a thread does when the plan's included usage or the credit balance runs out":"当套餐包含用量或额度余额用尽时线程的行为","Threads switch to Particle-1 with no usage charge; cloud machine time still uses credits or plan hours":"线程会切换到 Particle-1 且不收取用量费用；云机器时间仍消耗额度或套餐时长","Members can connect their own subscriptions and keys":"成员可以连接自己的订阅和密钥","Their own come first in threads they own, then the organization's":"在他们拥有的线程中优先使用自己的，然后使用组织的","Members can choose what happens when a subscription or key runs out":"成员可以选择订阅或密钥用尽时的行为","The organization's setting applies to every thread":"组织的设置适用于所有线程","Zero data retention models only":"仅零数据保留模型","Only models with zero data retention at the model provider. Model providers don't keep your prompts or outputs. Capy still stores your threads.":"仅使用在模型提供商处零数据保留的模型。模型提供商不会保留你的提示或输出。Capy 仍会存储你的线程。","Require zero data retention":"要求零数据保留","Threads can run on any model your organization allows":"线程可以运行在组织允许的任何模型上","Turn on zero data retention models only first":"请先开启“仅零数据保留模型”","Members' subscriptions serve threads under each plan's own retention terms":"成员的订阅按照各计划自身的保留条款为线程提供服务","Custom keys":"自定义密钥","Organization and member keys serve threads under the provider account's own retention terms, not Capy's zero data retention routing":"组织和成员密钥按照提供商账户自身的保留条款为线程提供服务，而非 Capy 的零数据保留路由","Manage projects, setup, snapshots, and environment variables, or create new projects from repositories":"管理项目、初始化、快照和环境变量，或从仓库创建新项目","Install the Capy GitHub App to pick repositories":"安装 Capy GitHub 应用以选择仓库","Install the Capy GitHub App":"安装 Capy GitHub 应用","Teach Capy to work with the services your team uses":"让 Capy 学会使用你团队所用的服务","Set up with Capy":"与 Capy 一起设置","Start a thread":"发起线程","Explore the marketplace":"浏览市场","Plugins, skills, and templates, listed by Capy":"由 Capy 列出的插件、技能和模板","Add your own":"添加你自己的","No plugins or MCP servers":"暂无插件或 MCP 服务器","Connected accounts and workspaces":"已关联的账户和工作区","Repositories, pull requests, and your account":"仓库、拉取请求和你的账户","Start threads from Slack messages and reply in thread":"从 Slack 消息发起线程并在消息串中回复","Delegate issues to Capy from Linear":"从 Linear 将议题委派给 Capy","Design files the agent can read and edit, shown live in the thread":"代理可读取和编辑的设计文件，在线程中实时显示","iOS and Android cloud devices for the agent":"供代理使用的 iOS 和 Android 云设备","Pro":"专业版","Reach private services from machines on your tailnet":"从你的 tailnet 中的机器访问私有服务","Machines sign in to your cloud with short-lived OIDC tokens, no keys stored":"机器使用短期 OIDC 令牌登录你的云，不存储密钥","Clouds":"云平台","Cloud":"云","Workload Identity Federation":"工作负载身份联合","IAM role with web identity":"使用 Web 身份的 IAM 角色","HashiCorp Vault JWT auth":"HashiCorp Vault JWT 认证","Entra workload identity federation":"Entra 工作负载身份联合","Turborepo Remote Cache":"Turborepo 远程缓存","Read-only Vercel Remote Cache for turbo":"供 turbo 使用的只读 Vercel 远程缓存","Generic OIDC":"通用 OIDC","Any vendor that trusts a custom OIDC provider":"任何信任自定义 OIDC 提供商的厂商","Issuer":"颁发者","Your cloud trusts tokens Capy signs for this organization":"你的云信任 Capy 为此组织签发的令牌","Discovery URL":"发现 URL","Service users and keys for programmatic access":"用于程序化访问的服务用户和密钥","Service users":"服务用户","No service users":"暂无服务用户","Non-human identities for automation and integrations":"用于自动化和集成的非人类身份","No API keys":"暂无 API 密钥","Credentials that act as you or a service user":"以你或服务用户身份运行的凭据","Run Capy on your own machine":"在你自己的机器上运行 Capy","The machines you paired to this organization":"你已与此组织配对的机器","Device":"设备","Status":"状态","Last seen":"最后在线","This PC":"此电脑","Moving threads":"移动线程","How a device thread's workspace moves between this device and the cloud":"设备线程的工作区如何在此设备与云之间移动","Cloud checkpoints":"云检查点","Keep a temporary cloud copy of uncommitted work on this device, respecting .gitignore, so a thread can move to the cloud while the device is offline.":"为此设备上未提交的工作保留临时云副本（遵循 .gitignore），以便设备离线时线程也能迁移到云。","Let Capy move threads between this device and the cloud":"允许 Capy 在此设备与云之间移动线程","Capy may move a thread to the cloud or back to this device when that unblocks the work, and says so in the thread. Off: only you can move a thread, from the machine menu below the message box.":"当能推进工作时，Capy 可以将线程移动到云或移回此设备，并在线程中说明。关闭：只有你能从消息框下方的机器菜单移动线程。","Bring sessions from other coding agents into Capy":"将其他编码代理的会话导入 Capy","Session access on this PC":"此电脑上的会话访问权限","What Capy reads and sends to find sessions":"Capy 为查找会话所读取和发送的内容","Finds Claude Code and Codex sessions on this PC":"在此电脑上查找 Claude Code 和 Codex 会话","Sends IDs, dates, repos, and folders to suggest projects, but no titles or messages":"发送 ID、日期、仓库和文件夹以推荐项目，但不发送标题或消息","Uploads only the sessions you pick":"仅上传你选择的会话","With their messages, for Capy to store and a model provider to summarize":"连同其消息一起，供 Capy 存储并由模型提供商生成摘要","Not allowed":"不允许","No session file is read until you allow it":"在你允许之前不会读取任何会话文件","Allow":"允许","Import history":"导入历史","Allow access above to find sessions":"允许上述访问以查找会话","Sessions in ~/.claude":"~/.claude 中的会话","Sessions in ~/.codex":"~/.codex 中的会话","What Capy follows in every thread":"Capy 在每个线程中遵循的内容","Files":"文件","Open one to edit it":"打开一个进行编辑","File":"文件","Empty":"空","Every project":"所有项目","Instructions Capy uses when a task matches":"任务匹配时 Capy 使用的指令","Skills in Drive":"云端硬盘中的技能","Capy sees each name and description, and opens a skill when a task matches":"Capy 会看到每个名称和描述，并在任务匹配时打开技能","How Capy names, runs, and archives threads":"Capy 如何命名、运行和归档线程","Thread titles":"线程标题","Add":"添加","Regenerate the title when":"在以下情况重新生成标题","Titles you set by hand are kept":"你手动设置的标题会保留","Never":"从不","Settling and archiving":"定稿与归档","A thread only settles on its own after you've read it and the agent has stopped":"只有在你阅读过且代理已停止后，线程才会自动定稿","Settle when pull requests are done":"拉取请求完成时定稿","After every pull request on a thread is merged or closed":"在线程上的每个拉取请求合并或关闭后","Settle idle threads":"闲置线程定稿","After this many days without activity":"在无活动达到这么多天后","Archive idle threads":"归档闲置线程","Pinned threads and threads with an open pull request are kept":"固定线程和有未关闭拉取请求的线程会保留","Subagents":"子代理","How far threads you start can fan out; Org default inherits the organization setting":"你发起的线程可以扩展的程度；组织默认继承组织设置","How many subagents may run at once across a thread's whole tree":"一个线程整棵树中可同时运行多少个子代理","Nested subagent depth":"嵌套子代理深度","How many levels of subagents may nest under a thread; 1 means subagents cannot spawn their own":"线程下可嵌套多少层子代理；1 表示子代理不能创建自己的子代理","How Capy commits and handles pull requests":"Capy 如何提交和处理拉取请求","Commit identity, signatures, and branch names":"提交身份、签名和分支名","Commit author":"提交作者","Who authors and co-authors Capy's commits, on desktop your own Git authors":"谁作为 Capy 提交的作者和共同作者，桌面端使用你自己的 Git 作者","You, Capy co-author":"你，Capy 为共同作者","Commit email":"提交邮箱","A verified email from your GitHub account, defaults to a private address":"来自你 GitHub 账户的已验证邮箱，默认为私密地址","Signed commits":"签名提交","Sign commits with your managed GPG key":"使用你托管的 GPG 密钥签名提交","Branch prefix":"分支前缀","Prefix for new Capy branches":"新建 Capy 分支的前缀","Personal overrides for threads you start; Org default inherits the organization setting":"针对你发起的线程的个人覆盖；组织默认继承组织设置","Open pull requests as":"拉取请求的打开方式","Drafts stay unpublished until you ask for a ready pull request":"草稿在你请求转为就绪拉取请求之前保持未发布","Open in Capy button":"“在 Capy 中打开”按钮","Adds an Open in Capy button to pull requests Capy opens":"在 Capy 打开的拉取请求中添加“在 Capy 中打开”按钮","Shown":"显示","Human feedback":"人类反馈","Reviews and comments from people":"来自人员的审查和评论","React":"回应","CI results":"CI 结果","When checks fail or settle on a pull request Capy opened":"当 Capy 打开的拉取请求检查失败或稳定时","Conflict response":"冲突处理","When an open pull request becomes conflicted":"当打开的拉取请求出现冲突时","Merge-conflict max thread age":"合并冲突的线程最大天数","Conflict updates wake threads active within this many days":"冲突更新会唤醒这么多天内活跃的线程","Review bots":"审查机器人","Review bot feedback":"审查机器人反馈","Reviews and comments from listed bots":"来自所列机器人的审查和评论","Ignore":"忽略","Bot list":"机器人列表","No review bots":"暂无审查机器人","Only these GitHub bots can leave feedback Capy acts on":"只有这些 GitHub 机器人可以留下 Capy 会采纳的反馈","Add bot":"添加机器人","Where Capy reviews pull requests":"Capy 在哪些仓库审查拉取请求","Repository settings":"仓库设置","Your organization pays for the automatic reviews it enables":"组织为其启用的自动审查付费","Repositories in your organization's projects show up here":"组织项目中的仓库会显示在这里","Your pull requests":"你的拉取请求","A personal switch; the organization's filters still apply":"个人开关；组织的过滤规则仍然适用","Automatic reviews on your pull requests":"对你拉取请求的自动审查","Connect your GitHub account to control reviews on your own pull requests":"关联你的 GitHub 账户以控制你自己拉取请求的审查","How thorough Capy is, what it skips, and what it follows":"Capy 的审查详尽程度、跳过内容和遵循内容","Review tiers":"审查层级","Choose the review tier for each pull request; higher tiers cost more per round":"为每个拉取请求选择审查层级；层级越高每轮费用越高","Capy auto routes review for you":"Capy 为你自动路由审查","Flex":"灵活","Guides":"指南","Review pull requests in chapters with summaries linked to the changed files":"分章节审查拉取请求，摘要链接到更改的文件","Generate pull request guides":"生成拉取请求指南","Writes a guide when someone opens the pull request in Capy":"当有人在 Capy 中打开拉取请求时编写指南","PR filters":"PR 过滤规则","No rules":"暂无规则","Pull requests that match a rule are not reviewed":"匹配规则的拉取请求不会被审查","Ignore paths":"忽略路径","No ignore paths":"暂无忽略路径","Files matching these patterns are not reviewed; a pull request that only touches them is skipped":"匹配这些模式的文件不会被审查；仅涉及这些文件的拉取请求会被跳过","Custom instructions":"自定义指令","No instructions":"暂无指令","Rules and files Capy follows on every review":"Capy 每次审查都遵循的规则和文件","Logo":"标志","Set the image used for this organization":"设置此组织使用的图片","Shown on threads, invitations, and integrations":"显示在线程、邀请和集成中","Organization ID":"组织 ID","Issue prefix":"议题前缀","Up to 8 letters before each issue number, blank for the default":"每个议题编号前最多 8 个字母，留空则使用默认值","Sharing":"共享","My default for new threads and Captains":"我对新线程和队长的默认设置","Preselected when you start a thread or Captain":"你发起线程或队长时预选","New work starts as":"新工作的初始可见性","Preselected for everyone who has not picked their own default":"为所有未选择自己默认值的人预选","Threads, Captains, and projects only the people named can see":"线程、队长和项目仅被点名的人可见","Delete organization":"删除组织","Permanently delete this organization and revoke all member access":"永久删除此组织并撤销所有成员的访问权限","Domains":"域名","No domains yet":"暂无域名","People with a verified email on these domains can join":"拥有这些域名下已验证邮箱的人可以加入","Members on your domains sign in through your company's identity provider":"你域名下的成员通过公司的身份提供商登录","No identity provider connected":"未关联身份提供商","Verify a domain with DNS to set up single sign-on":"通过 DNS 验证域名以设置单点登录","A second factor on top of every other sign-in":"在所有其他登录方式之上的第二因素","Require two-step verification":"要求两步验证","Set up two-step verification on your account first,":"请先在账户中设置两步验证，","in Security":"在安全设置中","The states every issue in this organization moves through, and the labels that tag them":"此组织中每个议题经历的状态，以及标记它们的标签","States":"状态","Closed issues leave counts and sit in folded sections at the bottom":"已关闭议题不计入数量，并位于底部的折叠区域","Add state":"添加状态","State":"状态","Issues":"议题","Counts as":"计为","In review":"审查中","Waiting":"等待中","Todo":"待办","Backlog":"待办列表","Closed":"已关闭","Canceled":"已取消","Labels":"标签","Tag issues across projects, for customers, areas, or kinds of work":"跨项目为议题打标签，用于客户、领域或工作类型","Run threads on infrastructure your organization controls":"在组织控制的基础设施上运行线程","Needs":"需求","Lite":"精简版","Connect your own Docker hosts, then members run threads on them":"连接你自己的 Docker 主机，成员即可在其上运行线程","All roles":"所有角色","Invite":"邀请","Role":"角色","Sign-in":"登录方式","Joined":"加入时间","Owner":"所有者","Plan, balance, and invoices for this organization":"此组织的套餐、余额和发票","This period":"本期","No plan":"无套餐","Free runs locally with your subscriptions and keys, includes 100 review credits a month":"免费版使用你的订阅和密钥在本地运行，每月包含 100 个审查额度","Purchased credits never expire":"购买的额度永不过期","Workspace":"工作区","Workspace type":"工作区类型","Individual workspace":"个人工作区","Personal":"个人","Machine memory":"机器内存","Choose a plan or purchase credits to run cloud machines":"选择套餐或购买额度以运行云机器","Payment":"支付","Auto-reload":"自动充值","Top up automatically when the balance runs low":"余额不足时自动充值","Payment method":"支付方式","Managed through the billing portal":"通过账单门户管理","Email receipts":"邮件收据","Billing activity":"账单活动","Invoices may take up to 24 hours to appear":"发票最多可能需要 24 小时才会显示","No invoices yet":"暂无发票","What's left":"剩余","Manage billing":"管理账单","Spend and tokens":"支出与令牌","Current period":"当前周期","Paid from your Capy credits":"从你的 Capy 额度支付","Ran on your own plans and keys, not billed":"使用你自己的套餐和密钥运行，未计费","Tokens":"令牌","Every source":"所有来源","per day":"每天","by model":"按模型","Total":"总计","Nothing billed by Capy in selected period":"所选周期内 Capy 未产生费用","Threads and members":"线程与成员","By cost":"按费用","No threads in selected period":"所选周期内没有线程","What Capy got done for this organization":"Capy 为此组织完成的工作","Custom":"自定义","All":"全部","Local":"本地","Everyone":"所有人","Capy contribution":"Capy 贡献","No last period":"无上一周期","No change":"无变化","PRs contributed to":"参与的 PR","Issues detected":"发现的议题","Over time":"随时间","By member":"按成员","No pull requests merged in selected period":"所选周期内没有合并的拉取请求","Member":"成员","No member activity in selected period":"所选周期内没有成员活动","Contribution":"贡献","touches in 365 days":"365 天内的触达次数","Less":"较少","More":"较多","Agent hours by weekday and hour":"按星期与小时统计的代理时长","No agent time in selected period":"所选周期内没有代理时长","Who changed what in this organization":"谁在此组织中更改了什么","Actor":"操作者","Via":"途径","Action":"操作","Subject":"对象","Paired device":"配对的设备","Created organization":"创建了组织","Mon":"周一","Tue":"周二","Wed":"周三","Thu":"周四","Fri":"周五","Sat":"周六","Sun":"周日","Jan":"1月","Feb":"2月","Mar":"3月","Apr":"4月","May":"5月","Jun":"6月","Jul":"7月","Aug":"8月","Sep":"9月","Oct":"10月","Nov":"11月","Dec":"12月","Edit sidebar pages":"编辑侧边栏页面","Start Capy at login":"登录时启动 Capy","Show Capy in the system tray":"在系统托盘显示 Capy","Change profile picture":"更换头像","Copy user ID":"复制用户 ID","GitHub actions":"GitHub 操作","Audit events":"审计事件","Referral kickback qualification":"推荐返利资格","Preview completion sound":"试听完成提示音","Upload custom sound":"上传自定义声音","Slack direct messages":"Slack 私信","Email payment receipts":"通过邮件发送付款收据","Change organization image":"更换组织图片","Copy organization ID":"复制组织 ID","Allow private work":"允许私有工作","Merge-conflict max thread age in days":"合并冲突线程最大天数","Bot list source":"机器人列表来源","Review tier mode":"审查层级模式","Period":"周期","Measure":"度量","Breakdown":"细分","Breakdown view":"细分视图","Sort threads":"排序线程","Range":"范围","Machine":"机器","Machine filter":"机器筛选","Project filter":"项目筛选","Member filter":"成员筛选","Activity totals":"活动总计","Chart":"图表","Open command menu":"打开命令菜单","Toggle sidebar":"切换侧边栏","Previous sidebar thread":"侧边栏上一个线程","Next sidebar thread":"侧边栏下一个线程","Next unread Captain or thread":"下一个未读队长或线程","Focus composer":"聚焦输入框","Toggle pane":"切换窗格","Open browser":"打开浏览器","Focus terminal":"聚焦终端","Save file":"保存文件","Previous thread tab":"上一个线程标签页","Next thread tab":"下一个线程标签页","Close other tabs":"关闭其他标签页","Reopen closed tab":"重新打开关闭的标签页","Pin tab":"固定标签页","Jump to tab 1–9":"跳转到标签页 1–9","No labels yet":"暂无标签","Add one here, or create one from an issue's label picker":"在此添加，或从议题的标签选择器中创建","Add label":"添加标签","No rewards or applied credits yet":"暂无奖励或已使用额度","Search settings":"搜索设置","Search shortcuts":"搜索快捷键","Search sources":"搜索来源","Where does this project live?":"这个项目放在哪里？","GitHub repository":"GitHub 仓库","Install the GitHub App":"安装 GitHub 应用","Folder on a machine":"机器上的文件夹","Git URL":"Git 地址","Clone onto this PC":"克隆到此电脑","Empty project":"空项目","No repository yet":"暂无仓库","You choose which repositories Capy can reach":"由你选择 Capy 可以访问哪些仓库","Install on GitHub":"在 GitHub 上安装","Access":"访问权限","Icon":"图标","Project name":"项目名称","Type a project name":"输入项目名称","Clone into":"克隆到","Clone":"克隆","Use Untitled project":"使用「未命名项目」"};

  // 这些区域里的文本一律不碰：代码、终端、输入框、富文本正文、diff
  var SKIP_SEL = [
    'pre', 'code', 'kbd', 'samp', 'textarea', 'input',
    '[contenteditable]', '[contenteditable=""]', '[contenteditable="true"]', '[contenteditable="plaintext-only"]',
    '[role="textbox"]', '[data-zh-skip]',
    '.cm-editor', '.cm-content', '.monaco-editor', '.xterm', '.xterm-screen',
    '[class*="markdown"]', '[class*="prose"]', '[class*="monaco"]', '[class*="ghostty"]',
    '[data-testid*="diff"]', '[class*="diff-view"]'
  ].join(', ');

  // 只有落在这些“外壳”元素里的文本才翻译，用户内容区（多为普通 div）天然被排除
  var CHROME_SEL = [
    'button', '[role="button"]', '[role="menuitem"]', '[role="menuitemradio"]', '[role="menuitemcheckbox"]',
    '[role="option"]', '[role="tab"]', '[role="switch"]', '[role="checkbox"]', '[role="radio"]',
    '[role="heading"]', '[role="menu"]', '[role="listbox"]', '[role="tooltip"]', '[role="status"]',
    '[role="alert"]', '[role="dialog"]', '[role="alertdialog"]', '[role="link"]', '[role="tablist"]',
    '[role="toolbar"]', '[role="navigation"]', '[role="banner"]', '[role="contentinfo"]',
    'label', 'legend', 'summary', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'th', 'caption',
    'nav', 'header', 'footer', 'aside', 'option', 'optgroup', 'a[href]',
    '[data-zh-safe]'
  ].join(', ');

  var ATTRS = ['placeholder', 'aria-placeholder', 'aria-label', 'title'];

  // 带动态后缀的属性文案（如 aria-label="Tasks · 3"），只替换固定前缀
  var ATTR_PREFIX = [
    ['Earlier plan · ', '之前的计划 · '],
    ['Tasks · ', '任务 · '],
    ['Threads · ', '线程 · ']
  ];

  // 这些文案出现在普通 div/span 里（不在 CHROME_SEL 语义元素内），但确属界面文案
  var SAFE_ANYWHERE = [
    'Captains', 'Threads', 'New thread', 'New Captain', 'Projects', 'Settings',
    'Finish setting up', 'Search models', 'Add to favorites', 'Featured',
    'Reasoning', 'Context', 'Input per 1M', 'Output per 1M', 'By provider',
    'Runs a crew of threads for you', 'Start without a project', 'Create a Captain',
    'Ask anything', ', / for commands, @ for context'
  ];

  function lookup(text) {
    if (!text) return '';
    if (Object.prototype.hasOwnProperty.call(DICT, text)) return DICT[text];
    var collapsed = text.replace(/\s+/g, ' ').trim();
    return Object.prototype.hasOwnProperty.call(DICT, collapsed) ? DICT[collapsed] : '';
  }

  // 活动汇总标签（如 "Edited files, ran scripts"）首字母会被应用大写，词典键统一用小写
  function decap(text) {
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  }

  function lookupLoose(text) {
    return lookup(text) || lookup(decap(text));
  }

  function trInner(s) {
    var z = lookup(s);
    return z || s;
  }

  var MONTHS = {
    Jan: '1月', Feb: '2月', Mar: '3月', Apr: '4月', May: '5月', Jun: '6月',
    Jul: '7月', Aug: '8月', Sep: '9月', Oct: '10月', Nov: '11月', Dec: '12月'
  };
  var WEEKDAYS = {
    Monday: '周一', Tuesday: '周二', Wednesday: '周三', Thursday: '周四',
    Friday: '周五', Saturday: '周六', Sunday: '周日'
  };
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  // 带变量的界面文案：回调里可以对捕获组继续查词典
  var DYNAMIC_FN = [
    [/^Edit shortcut for (.+)$/, function (m) { return '编辑快捷键：' + trInner(m[1]); }],
    [/^Actions for (.+)$/, function (m) { return '操作：' + trInner(m[1]); }],
    [/^Threads from (.+), (Desktop app|Slack)$/, function (m) {
      return '来自' + trInner(m[1]) + '的线程（' + trInner(m[2]) + '）';
    }],
    [/^(Mentioned you|Failed|Pull request merged|Review finished), (Desktop app|Slack)$/, function (m) {
      return trInner(m[1]) + '（' + trInner(m[2]) + '）';
    }],
    [/^Sort by (.+), (ascending|descending)$/, function (m) {
      return '按' + trInner(m[1]) + (m[2] === 'ascending' ? '升序' : '降序') + '排序';
    }],
    [/^Reorder (.+)$/, function (m) { return '重新排序：' + trInner(m[1]); }],
    [/^(.+) actions$/, function (m) { return trInner(m[1]) + '操作'; }],
    [/^Copy (.+) URL$/, function (m) { return '复制' + trInner(m[1]) + ' URL'; }],
    [/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([A-Z][a-z]{2}) (\d{1,2}), (\d{4}) \(([^)]+)\), (\d+) touches?$/, function (m) {
      return WEEKDAYS[m[1]] + '，' + m[4] + '年' + MONTHS[m[2]] + m[3] + '日（' + m[5] + '），' + m[6] + ' 次触达';
    }],
    [/^([A-Z][a-z]{2}) (\d{1,2}), (\d{1,2}):(\d{2}) (AM|PM)$/, function (m) {
      var h = parseInt(m[3], 10) % 12;
      if (m[5] === 'PM') h += 12;
      return MONTHS[m[1]] + m[2] + '日 ' + pad2(h) + ':' + m[4];
    }],
    [/^([A-Z][a-z]{2}) (\d{1,2}) – ([A-Z][a-z]{2}) (\d{1,2})$/, function (m) {
      return MONTHS[m[1]] + m[2] + '日 – ' + MONTHS[m[3]] + m[4] + '日';
    }],
    [/^([A-Z][a-z]{2}) (\d{4})$/, function (m) { return m[2] + '年' + MONTHS[m[1]]; }],
    [/^([\d.]+)(h)? vs last period$/, function (m) {
      return m[1] + (m[2] ? ' 小时' : '') + '（对比上一周期）';
    }],
    [/^Everyone at (.+)['’]s workspace$/, function (m) {
      return trInner(m[1]) + ' 工作区内的所有人';
    }],
    [/^Use (.+)$/, function (m) {
      var inner = trInner(m[1]);
      if (inner === m[1]) return '';
      return '使用「' + inner + '」';
    }]
  ];

  // 动态拼接的文案：正则匹配后替换，$1 等取自原文
  var DYNAMIC = [
    [/^(\d+)\s*(?:s|sec|secs|seconds?)$/i, '$1 秒'],
    [/^(\d+)\s*(?:m|min|mins|minutes?)$/i, '$1 分钟'],
    [/^(\d+)\s*(?:h|hr|hrs|hours?)$/i, '$1 小时'],
    [/^(\d+)\s*(?:d|days?)$/i, '$1 天'],
    [/^(\d+)\s*threads?$/i, '$1 个线程'],
    [/^(\d+)\s*files?$/i, '$1 个文件'],
    [/^(\d+)\s*selected$/i, '已选 $1 项'],
    [/^(\d+)\s*left$/i, '还剩 $1 项'],
    [/^(\d+)\s*of\s*(\d+)$/i, '$1 / $2'],
    [/^(\d+)\s*s\s*ago$/i, '$1 秒前'],
    [/^(\d+)\s*m\s*ago$/i, '$1 分钟前'],
    [/^(\d+)\s*h\s*ago$/i, '$1 小时前'],
    [/^(\d+)\s*d\s*ago$/i, '$1 天前'],
    [/^(\d+)\s*w\s*ago$/i, '$1 周前'],
    [/^(\d+)\s*mo\s*ago$/i, '$1 个月前'],
    [/^(\d+)\s*y\s*ago$/i, '$1 年前'],
    [/^(\d+)\s*active members?$/i, '$1 位活跃成员'],
    [/^(\d+)\s*of\s*(\d+)\s*GB$/i, '$1 / $2 GB'],
    [/^Email a receipt to (\S+) after each payment$/i, '每次付款后向 $1 发送收据'],
    [/^(\d+)\s*more to unlock$/i, '还需 $1 位即可解锁'],
    [/^(\d+)\s*touches? in (\d+) days$/i, '$2 天内 $1 次触达']
  ];

  function translateText(node) {
    var raw = node.nodeValue;
    if (!raw) return;
    var lead = raw.match(/^\s*/)[0];
    var trail = raw.match(/\s*$/)[0];
    var core = raw.slice(lead.length, raw.length - trail.length);
    if (!core) return;
    var parent0 = node.parentNode;
    var zh = lookupLoose(core);
    var viaDynamic = false;
    if (!zh) {
      for (var di = 0; di < DYNAMIC.length; di++) {
        if (DYNAMIC[di][0].test(core)) { zh = core.replace(DYNAMIC[di][0], DYNAMIC[di][1]); viaDynamic = true; break; }
      }
    }
    if (!zh) {
      for (var fi = 0; fi < DYNAMIC_FN.length; fi++) {
        var fm = core.match(DYNAMIC_FN[fi][0]);
        if (fm) { zh = DYNAMIC_FN[fi][1](fm); viaDynamic = true; break; }
      }
    }
    // 文案被拆成相邻两个节点（如 "Clone onto this " + "PC"）时，合并后再查词典
    var joinSib = null;
    if (!zh) {
      var sib = node.nextSibling;
      if (!sib && parent0 && parent0.nodeType === 1) sib = parent0.nextElementSibling;
      if (sib && sib.nodeType === 3) {
        var z2 = lookupLoose((core + ' ' + sib.nodeValue).replace(/\s+/g, ' ').trim());
        if (z2) { zh = z2; viaDynamic = true; joinSib = sib; }
      } else if (sib && sib.nodeType === 1 && !sib.querySelector('*')) {
        var z3 = lookupLoose((core + ' ' + sib.textContent).replace(/\s+/g, ' ').trim());
        if (z3) { zh = z3; viaDynamic = true; joinSib = sib; }
      }
    }
    if (!zh || zh === core) return;
    var parent = node.parentNode;
    if (!parent || parent.nodeType !== 1) return;
    if (parent.closest(SKIP_SEL)) return;
    // 设置页没有用户内容，整页文案都按界面处理
    var inSettings = /^\/settings(\/|$)/.test(location.pathname);
    if (!parent.closest(CHROME_SEL) && !viaDynamic && !inSettings && SAFE_ANYWHERE.indexOf(core) < 0) return;
    node.nodeValue = lead + zh + trail;
    if (joinSib) {
      if (joinSib.nodeType === 3) joinSib.nodeValue = '';
      else joinSib.textContent = '';
    }
  }

  function translateAttr(el, name) {
    if (!el || el.nodeType !== 1 || !el.hasAttribute(name)) return;
    var raw = el.getAttribute(name);
    if (!raw) return;
    var zh = lookup(raw);
    if (!zh) {
      for (var pi = 0; pi < ATTR_PREFIX.length; pi++) {
        if (raw.indexOf(ATTR_PREFIX[pi][0]) === 0) {
          zh = ATTR_PREFIX[pi][1] + raw.slice(ATTR_PREFIX[pi][0].length);
          break;
        }
      }
    }
    if (!zh) {
      for (var fi = 0; fi < DYNAMIC_FN.length; fi++) {
        var fm = raw.match(DYNAMIC_FN[fi][0]);
        if (fm) { zh = DYNAMIC_FN[fi][1](fm); break; }
      }
    }
    if (!zh || zh === raw) return;
    var inSettings = /^\/settings(\/|$)/.test(location.pathname);
    if (name !== 'placeholder' && name !== 'aria-placeholder') {
      if (el.closest(SKIP_SEL)) return;
      if (!el.closest(CHROME_SEL) && !el.matches('input, textarea') && !inSettings) return;
    }
    el.setAttribute(name, zh);
  }

  function translateElement(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.closest(SKIP_SEL)) return;
    for (var i = 0; i < ATTRS.length; i++) translateAttr(el, ATTRS[i]);
    var attrs = el.querySelectorAll('[placeholder],[aria-placeholder],[aria-label],[title]');
    for (var j = 0; j < attrs.length; j++) {
      for (var k = 0; k < ATTRS.length; k++) translateAttr(attrs[j], ATTRS[k]);
    }
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) translateText(n);
  }

  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateText(root); return; }
    if (root.nodeType !== 1) return;
    translateElement(root);
  }

  function start() {
    document.documentElement.lang = 'zh-CN';
    // 单个节点异常不应导致整页放弃翻译，监听器必须照常挂上
    try { translateTree(document.body); } catch (e) { console.warn('[capy-zh] initial pass failed', e); }
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var added = m.addedNodes[j];
            if (added.nodeType === 1) translateTree(added);
            else if (added.nodeType === 3) translateText(added);
          }
        } else if (m.type === 'characterData') {
          translateText(m.target);
        } else if (m.type === 'attributes') {
          translateAttr(m.target, m.attributeName);
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
