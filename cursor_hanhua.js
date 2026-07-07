/*
 * Cursor 全界面汉化脚本 - macOS
 * 基于 MutationObserver 动态翻译所有 UI 文本
 */
(function() {
    'use strict';

    // ========== 翻译字典 ==========
    var FanYi_CiDian = new Map([
        // --- 左侧导航栏 ---
        ["General", "通用"],
        ["Agents", "智能体"],
        ["Tab", "代码补全"],
        ["Cloud Agents", "云端智能体"],
        ["Plugins", "插件"],
        ["Rules, Skills, Subagents", "规则、技能、子智能体"],
        ["Tools & MCP", "工具与 MCP"],
        ["Hooks", "钩子"],
        ["Indexing & Docs", "索引与文档"],
        ["Network", "网络"],
        ["Marketplace", "市场"],
        ["Beta", "测试版"],
        ["Features", "功能"],
        ["Models", "模型"],
        ["Rules", "规则"],
        ["Docs", "文档"],
        ["Search settings Ctrl+F", "搜索设置 Ctrl+F"],
        ["Search settings", "搜索设置"],
        ["Pro Plan", "专业版计划"],
        ["Chat", "聊天"],
        ["MCP Tools", "MCP工具"],
        ["MCP Servers", "MCP 服务器"],
        ["MCP servers", "MCP 服务器"],

        // --- 账户与通用 ---
        ["Account", "账户"],
        ["Sign In", "登录"],
        ["Sign Out", "退出登录"],
        ["Log In", "登录"],
        ["Log Out", "退出登录"],
        ["Logout", "退出登录"],
        ["Manage Subscription", "管理订阅"],
        ["Manage Account", "管理账户"],
        ["Manage", "管理"],
        ["Manage your account and billing", "管理您的账户和账单"],
        ["Plan & Usage", "计划与用量"],
        ["Upgrade", "升级"],
        ["Upgrade to Pro", "升级到专业版"],
        ["Upgrade to Pro now", "立即升级到专业版"],
        ["Upgrade Plan", "升级计划"],
        ["Free", "免费版"],
        ["Pro", "专业版"],
        ["Business", "企业版"],
        ["Usage", "用量"],
        ["On-Demand", "按需"],
        ["On-Demand Spending", "按需消费"],
        ["On-Demand Usage", "按需用量"],
        ["Monthly Limit", "每月限额"],
        ["Fixed", "固定"],
        ["Unlimited", "无限制"],
        ["Total", "合计"],
        ["Start Plan Now", "立即开始计划"],
        ["Start Pro Now", "立即开始专业版"],
        ["Sign in to get started with Cursor's AI features", "登录以开始使用 Cursor 的 AI 功能"],

        // --- 隐私 ---
        ["Privacy", "隐私"],
        ["Privacy Mode", "隐私模式"],
        ["Privacy mode", "隐私模式"],
        ["Privacy Mode Enabled", "隐私模式已启用"],
        ["Privacy Mode (Legacy)", "隐私模式（旧版）"],
        ["Enable Privacy Mode", "启用隐私模式"],
        ["Share Data", "共享数据"],
        ["Data Sharing Enabled", "数据共享已启用"],
        ["Enabled", "已启用"],
        ["Disabled", "已禁用"],
        ["enabled", "已启用"],
        ["disabled", "已禁用"],
        ["Hide Email Address", "隐藏邮箱地址"],
        ["Switch to Privacy Mode", "切换到隐私模式"],

        // --- 外观 ---
        ["Appearance", "外观"],
        ["Editor", "编辑器"],
        ["Editor Settings", "编辑器设置"],
        ["Editor (Classic)", "编辑器（经典）"],
        ["Configure font, formatting, minimap and more", "配置字体、格式化、小地图等"],
        ["Theme", "主题"],
        ["Keyboard Shortcuts", "键盘快捷键"],
        ["Configure keyboard shortcuts", "配置键盘快捷键"],
        ["Color Theme", "颜色主题"],
        ["File Icon Theme", "文件图标主题"],
        ["Product Icon Theme", "产品图标主题"],
        ["Font Size", "字体大小"],
        ["Font Family", "字体"],
        ["Line Height", "行高"],
        ["Tab Size", "Tab 大小"],
        ["Word Wrap", "自动换行"],
        ["Auto Save", "自动保存"],
        ["Format On Save", "保存时格式化"],
        ["Minimap", "小地图"],
        ["Breadcrumbs", "面包屑导航"],
        ["Layout", "布局"],
        ["Default Layout", "默认布局"],
        ["Status Bar", "状态栏"],
        ["Title Bar", "标题栏"],
        ["Colors", "颜色"],
        ["Hue", "色相"],
        ["Intensity", "强度"],
        ["Reduce Transparency", "减少透明度"],
        ["Typography", "排版"],
        ["UI Font Size", "界面字体大小"],
        ["Code Font Size", "代码字体大小"],
        ["UI Font Family", "界面字体"],
        ["Code Font Family", "代码字体"],
        ["System font", "系统字体"],
        ["System monospace", "系统等宽字体"],
        ["Light", "浅色"],
        ["Dark", "深色"],
        ["High contrast", "高对比度"],

        // --- 导入与更新 ---
        ["Cursor Account", "Cursor 账户"],
        ["Import Settings from VS Code", "从 VS Code 导入设置"],
        ["Import settings, extensions, and keybindings from VS Code", "从 VS Code 导入设置、扩展和快捷键"],
        ["Importing", "导入中"],
        ["Update Access", "更新通道"],
        ["Early Access", "抢先体验"],
        ["Notifications", "通知"],
        ["System Notifications", "系统通知"],
        ["Warning Notifications", "警告通知"],
        ["Menu Bar Icon", "菜单栏图标"],

        // --- 智能体 ---
        ["Auto-Run", "自动运行"],
        ["Auto-Run Mode", "自动运行模式"],
        ["Run Everything", "运行所有"],
        ["Ask Every Time", "每次询问"],
        ["Agent Review", "Agent 审查"],
        ["Default Location", "默认位置"],
        ["Pane", "面板"],
        ["Window", "窗口"],
        ["Text Size", "文字大小"],
        ["Adjust the conversation text size", "调整对话文字大小"],
        ["Small", "小"],
        ["Large", "大"],
        ["Extra Large", "超大"],
        ["Auto-Clear Chat", "自动清除对话"],
        ["Queue Messages", "消息队列"],
        ["Always", "始终"],
        ["Never", "从不"],
        ["Auto", "自动"],
        ["Voice Mode", "语音模式"],
        ["Completion Sound", "完成提示音"],
        ["Play a sound when Agent finishes responding", "当 Agent 完成回复时播放提示音"],
        ["Submit with Ctrl + Enter", "使用 Ctrl + Enter 提交"],

        // --- 代码补全 ---
        ["Cursor Tab", "Cursor Tab"],
        ["Enable Cursor Tab", "启用 Cursor Tab"],
        ["Cursor Prediction", "Cursor 预测"],
        ["Enable Cursor Prediction", "启用 Cursor 预测"],
        ["Partial Accepts", "部分接受"],
        ["Suggestions While Commenting", "注释时的建议"],
        ["Whitespace-Only Suggestions", "仅空白建议"],
        ["Imports", "导入"],
        ["Auto-Import", "自动导入"],
        ["Auto Import for Python BETA", "Python 自动导入 测试版"],

        // --- 规则/技能/子智能体 ---
        ["User Rules", "用户规则"],
        ["Project Rules", "项目规则"],
        ["Add Rule", "添加规则"],
        ["Add rule", "添加规则"],
        ["Delete Rule", "删除规则"],
        ["No Rules Yet", "暂无规则"],
        ["Skills", "技能"],
        ["No Skills Yet", "暂无技能"],
        ["Delete Skill", "删除技能"],
        ["Subagents", "子智能体"],
        ["No Subagents Yet", "暂无子智能体"],
        ["Delete Subagent", "删除子智能体"],
        ["Commands", "命令"],
        ["No Commands Yet", "暂无命令"],
        ["Delete Command", "删除命令"],

        // --- 索引与文档 ---
        ["Codebase", "代码库"],
        ["Codebase Indexing", "代码库索引"],
        ["Codebase indexing", "代码库索引"],
        ["Index New Folders", "索引新文件夹"],
        ["Pause Indexing", "暂停索引"],
        ["Paused", "已暂停"],
        ["Delete Index", "删除索引"],
        ["Context", "上下文"],
        ["Add Doc", "添加文档"],
        ["No Docs Added", "暂无已添加的文档"],
        ["Web Search Tool", "网页搜索工具"],
        ["Allow Agent to search the web for relevant information", "允许 Agent 搜索网络以获取相关信息"],

        // --- 网络 ---
        ["HTTP Compatibility Mode", "HTTP 兼容模式"],
        ["HTTP/2", "HTTP/2"],
        ["HTTP/1.1", "HTTP/1.1"],
        ["Network Diagnostics", "网络诊断"],
        ["Fetch Domain Allowlist", "域名获取白名单"],

        // --- 模型 ---
        ["API Key", "API 密钥"],
        ["API Keys", "API 密钥"],
        ["Base URL", "基础 URL"],
        ["Override OpenAI Base URL", "覆盖 OpenAI 基础 URL"],
        ["OpenAI API Key", "OpenAI API 密钥"],
        ["Anthropic API Key", "Anthropic API 密钥"],
        ["Google API Key", "Google API 密钥"],
        ["Azure OpenAI", "Azure OpenAI"],
        ["AWS Bedrock", "AWS Bedrock"],
        ["Deployment Name", "部署名称"],
        ["Region", "区域"],
        ["Access Key ID", "访问密钥 ID"],
        ["Secret Access Key", "秘密访问密钥"],
        ["Add Model", "添加模型"],
        ["Add or search model", "添加或搜索模型"],
        ["Remove Model", "移除模型"],
        ["Test Model", "测试模型"],
        ["Verify", "验证"],
        ["Enter your OpenAI API Key", "输入您的 OpenAI API 密钥"],
        ["Enter your Anthropic API Key", "输入您的 Anthropic API 密钥"],
        ["Enter your Google AI Studio API Key", "输入您的 Google AI Studio API 密钥"],
        ["Enter your Azure OpenAI API Key", "输入您的 Azure OpenAI API 密钥"],
        ["View All Models", "查看所有模型"],
        ["Custom Modes", "自定义模式"],
        ["Default Mode", "默认模式"],
        ["MAX Mode", "MAX模式"],

        // --- 通用 UI ---
        ["Save", "保存"],
        ["Cancel", "取消"],
        ["Delete", "删除"],
        ["Edit", "编辑"],
        ["Add", "添加"],
        ["Remove", "移除"],
        ["Create", "创建"],
        ["Reset", "重置"],
        ["Reset All", "全部重置"],
        ["Apply", "应用"],
        ["Close", "关闭"],
        ["Search", "搜索"],
        ["Settings", "设置"],
        ["Preferences", "首选项"],
        ["Configuration", "配置"],
        ["Configure", "配置"],
        ["Enable", "启用"],
        ["Disable", "禁用"],
        ["On", "开"],
        ["Off", "关"],
        ["OK", "确定"],
        ["Yes", "是"],
        ["No", "否"],
        ["None", "无"],
        ["All", "全部"],
        ["Default", "默认"],
        ["Custom", "自定义"],
        ["More", "更多"],
        ["Less", "更少"],
        ["Show", "显示"],
        ["Hide", "隐藏"],
        ["Copy", "复制"],
        ["Open", "打开"],
        ["New", "新建"],
        ["Preview", "预览"],
        ["Submit", "提交"],
        ["Confirm", "确认"],
        ["Continue", "继续"],
        ["Back", "返回"],
        ["Next", "下一步"],
        ["Previous", "上一步"],
        ["Done", "完成"],
        ["Loading...", "加载中..."],
        ["Loading", "加载中"],
        ["Retry", "重试"],
        ["Learn more", "了解更多"],
        ["Learn More", "了解更多"],
        ["Dismiss", "关闭"],
        ["Install", "安装"],
        ["Installed", "已安装"],
        ["Uninstall", "卸载"],
        ["Update", "更新"],
        ["Name", "名称"],
        ["Value", "值"],
        ["Key", "键"],
        ["Status", "状态"],
        ["Actions", "操作"],
        ["Warning", "警告"],
        ["Info", "信息"],
        ["Error", "错误"],
        ["Success", "成功"],
        ["Failed", "失败"],
        ["Pending", "等待中"],
        ["Active", "活动"],
        ["Running", "运行中"],
        ["Syncing", "同步中"],
        ["Restart", "重启"],
        ["Download", "下载"],
        ["Import", "导入"],
        ["Export", "导出"],
        ["Applying Changes", "正在应用更改"],
        ["Get Started", "开始使用"],
        ["Agent", "智能体"],
        ["User", "用户"],
        ["Background Agent", "后台Agent"],
        ["Notepads", "记事本"],
        ["BETA", "测试版"],

        // --- 菜单栏 ---
        ["File", "文件"],
        ["New Agent", "新建智能体"],
        ["Open Folder", "打开文件夹"],
        ["New Terminal", "新建终端"],
        ["New Browser", "新建浏览器"],
        ["Open Editor Window", "打开编辑器窗口"],
        ["Exit", "退出"],
        ["Undo", "撤销"],
        ["Redo", "重做"],
        ["Cut", "剪切"],
        ["Paste", "粘贴"],
        ["Select All", "全选"],
        ["Open Changes", "打开更改"],
        ["Open Browser", "打开浏览器"],
        ["Open File", "打开文件"],
        ["Open Terminal", "打开终端"],
        ["Help", "帮助"],
        ["Command Palette", "命令面板"],
        ["View License", "查看许可证"],
        ["Mode", "模式"],
        ["View", "视图"],

        // --- 命令面板 ---
        ["Search files, actions, agents...", "搜索文件、操作、智能体..."],
        ["Use Voice", "使用语音"],
        ["Pin / Unpin Agent", "固定/取消固定智能体"],
        ["Go Back", "返回"],
        ["Go Forward", "前进"],
        ["Plan Mode", "计划模式"],
        ["Ask Mode", "询问模式"],
        ["Debug Mode", "调试模式"],
        ["Open Marketplace", "打开市场"],
        ["Toggle Full Screen", "切换全屏"],

        // --- 更多 cursor-i18n 补充 ---
        ["Preferences", "首选项"],
        ["Configure font, formatting, minimap and more", "配置字体、格式化、小地图等"],
        ["Import", "导入"],
        ["No description", "无描述"],
        ["All Files", "所有文件"],
        ["Audio Files", "音频文件"],
        ["System Tray Icon", "系统任务栏图标"],
        ["Inline Editing & Terminal", "内联编辑与终端"],
        ["Terminal Hint", "终端提示"],
        ["Inline Diffs", "内联差异"],
        ["Themed Diff Backgrounds", "主题化差异背景"],
        ["Notification Sound", "通知声音"],
        ["Default sound", "默认声音"],
        ["Browse...", "浏览..."],
        ["Explore", "探索"],
        ["Popular", "热门"],
        ["Trending", "趋势"],
        ["Development", "开发"],
        ["Extension Security", "扩展安全"],
        ["Sign in to get started with Cursor's AI features", "登录以开始使用 Cursor 的 AI 功能"],
    ]);

    // ========== Codex 补充词库：覆盖 Cursor 自定义界面与常见 VS Code 面板 ==========
    var BuChong_CiDian = [
        // --- Cursor 空编辑器 / 项目入口 ---
        ["New project", "新建项目"],
        ["Open project", "打开项目"],
        ["Recent projects", "最近项目"],
        ["View all", "查看全部"],
        ["Try a new window for running parallel agents", "尝试用新窗口运行并行智能体"],
        ["Clone repo", "克隆仓库"],
        ["Clone Repository", "克隆仓库"],
        ["Connect via SSH", "通过 SSH 连接"],
        ["Connect via WSL", "通过 WSL 连接"],
        ["New Window", "新建窗口"],
        ["Open Background Agent Overview", "打开后台智能体概览"],
        ["Connect GitHub", "连接 GitHub"],
        ["Connect Your Repos", "连接你的仓库"],
        ["Connect your Repos to Cursor", "将你的仓库连接到 Cursor"],
        ["Connect Repos", "连接仓库"],
        ["Connect repositories", "连接仓库"],
        ["Remove Recent Project", "移除最近项目"],
        ["Select Workspace", "选择工作区"],
        ["Open Workspace", "打开工作区"],
        ["Save Workspace", "保存工作区"],
        ["Workspace", "工作区"],
        ["Workspaces", "工作区"],
        ["Project", "项目"],
        ["Projects", "项目"],
        ["Repository", "仓库"],
        ["Repositories", "仓库"],
        ["Repo", "仓库"],
        ["Repos", "仓库"],

        // --- Cursor Agent / Chat / Composer ---
        ["Composer", "编辑器智能体"],
        ["New Composer", "新建编辑器智能体"],
        ["Ask", "询问"],
        ["New Chat", "新建聊天"],
        ["Clear Chat", "清空聊天"],
        ["Chat History", "聊天历史"],
        ["Prompt", "提示词"],
        ["Prompts", "提示词"],
        ["Agent name", "智能体名称"],
        ["Agent Name", "智能体名称"],
        ["Profile picture preview", "头像预览"],
        ["Profile picture URL", "头像 URL"],
        ["Profile picture URL (optional)", "头像 URL（可选）"],
        ["Describe this agent's role, personality, behavior, and desired subscriptions...", "描述这个智能体的角色、个性、行为和需要订阅的内容..."],
        ["Start this session with instructions...", "用说明开始此会话..."],
        ["Tell this agent what to coordinate...", "告诉这个智能体要协调什么..."],
        ["Set Up Agent", "设置智能体"],
        ["New session", "新建会话"],
        ["Add instructions to create this session.", "添加说明以创建此会话。"],
        ["Describe this agent to create it.", "描述此智能体以创建它。"],
        ["Add instructions to create this agent.", "添加说明以创建此智能体。"],
        ["Choose a repository to create this agent.", "选择一个仓库来创建此智能体。"],
        ["Choose a repository to create this session.", "选择一个仓库来创建此会话。"],
        ["Add an agent name to create this agent.", "添加智能体名称以创建此智能体。"],
        ["Add an agent name to create this session.", "添加智能体名称以创建此会话。"],
        ["Choose a repository and add an agent name to create this agent.", "选择仓库并添加智能体名称以创建此智能体。"],
        ["Choose a repository and add an agent name to create this session.", "选择仓库并添加智能体名称以创建此会话。"],
        ["Background Agents", "后台智能体"],
        ["Background Agent Overview", "后台智能体概览"],
        ["Parallel Agents", "并行智能体"],
        ["Cloud Agent", "云端智能体"],
        ["Cloud Runtime", "云端运行环境"],
        ["Run in Background", "在后台运行"],
        ["Run in Cloud", "在云端运行"],
        ["Local Machine", "本机"],
        ["Remote Machine", "远程机器"],
        ["My Machine", "我的机器"],
        ["My Machines", "我的机器"],
        ["No repo", "无仓库"],
        ["No repository", "无仓库"],
        ["No workspace", "无工作区"],
        ["No project", "无项目"],
        ["Suggested", "建议"],
        ["Suggested Projects", "建议项目"],
        ["Recent", "最近"],
        ["Temporary", "临时"],
        ["Private Worker", "私有 Worker"],
        ["Private Workers", "私有 Worker"],
        ["Create Cloud Environment", "创建云环境"],
        ["Environment", "环境"],
        ["Environments", "环境"],
        ["Instance", "实例"],
        ["Instances", "实例"],

        // --- Cursor AI 操作 ---
        ["Accept", "接受"],
        ["Accept All", "全部接受"],
        ["Reject", "拒绝"],
        ["Reject All", "全部拒绝"],
        ["Keep", "保留"],
        ["Keep All", "全部保留"],
        ["Apply All", "全部应用"],
        ["Review", "审查"],
        ["Review Changes", "审查更改"],
        ["Open Changes", "打开更改"],
        ["Restore Checkpoint", "恢复检查点"],
        ["Checkpoint", "检查点"],
        ["Checkpoints", "检查点"],
        ["Diff", "差异"],
        ["Inline Diff", "内联差异"],
        ["Thinking", "思考中"],
        ["Generating", "生成中"],
        ["Running command", "正在运行命令"],
        ["Running terminal command", "正在运行终端命令"],
        ["Reading file", "正在读取文件"],
        ["Editing file", "正在编辑文件"],
        ["Searching", "搜索中"],
        ["Indexing", "索引中"],
        ["Analyzing", "分析中"],
        ["Summarizing", "总结中"],
        ["Stopped", "已停止"],
        ["Stop generating", "停止生成"],
        ["Regenerate", "重新生成"],
        ["Add Context", "添加上下文"],
        ["Context Window", "上下文窗口"],
        ["Add Files", "添加文件"],
        ["Attach", "附加"],
        ["Attach Context", "附加上下文"],
        ["Use Current File", "使用当前文件"],
        ["Use Selection", "使用选区"],
        ["Search Codebase", "搜索代码库"],
        ["Search Web", "搜索网页"],
        ["Web Search", "网页搜索"],
        ["Reasoning", "推理"],
        ["Fast", "快速"],
        ["Balanced", "均衡"],
        ["Max", "最大"],

        // --- VS Code 常用区域 / 菜单 / 命令 ---
        ["Explorer", "资源管理器"],
        ["Search", "搜索"],
        ["Source Control", "源代码管理"],
        ["Run and Debug", "运行和调试"],
        ["Extensions", "扩展"],
        ["Problems", "问题"],
        ["Output", "输出"],
        ["Debug Console", "调试控制台"],
        ["Terminal", "终端"],
        ["Ports", "端口"],
        ["Timeline", "时间线"],
        ["Outline", "大纲"],
        ["Accounts", "账户"],
        ["Activity Bar", "活动栏"],
        ["Side Bar", "侧边栏"],
        ["Primary Side Bar", "主侧边栏"],
        ["Secondary Side Bar", "辅助侧边栏"],
        ["Panel", "面板"],
        ["Status Bar", "状态栏"],
        ["Command Center", "命令中心"],
        ["Menu Bar", "菜单栏"],
        ["Title Bar", "标题栏"],
        ["Editor Area", "编辑器区域"],
        ["Open Editors", "打开的编辑器"],
        ["Keyboard Shortcuts", "键盘快捷方式"],
        ["User Settings", "用户设置"],
        ["Workspace Settings", "工作区设置"],
        ["Default Settings", "默认设置"],
        ["Settings Sync", "设置同步"],
        ["Profiles", "配置文件"],
        ["Profile", "配置文件"],
        ["Snippets", "代码片段"],
        ["Tasks", "任务"],
        ["Zen Mode", "禅模式"],
        ["Full Screen", "全屏"],
        ["Toggle Full Screen", "切换全屏"],
        ["Developer Tools", "开发者工具"],
        ["Open DevTools", "打开开发者工具"],
        ["Reload Window", "重新加载窗口"],

        // --- 文件 / 编辑器 ---
        ["New File", "新建文件"],
        ["New Folder", "新建文件夹"],
        ["Open File...", "打开文件..."],
        ["Open Folder...", "打开文件夹..."],
        ["Open Workspace from File...", "从文件打开工作区..."],
        ["Save As...", "另存为..."],
        ["Save All", "全部保存"],
        ["Close Editor", "关闭编辑器"],
        ["Close Folder", "关闭文件夹"],
        ["Close Window", "关闭窗口"],
        ["Close All", "全部关闭"],
        ["Close Others", "关闭其他"],
        ["Close Saved", "关闭已保存"],
        ["Close to the Right", "关闭右侧"],
        ["Reopen Closed Editor", "重新打开已关闭的编辑器"],
        ["Split Editor", "拆分编辑器"],
        ["Split Editor Right", "向右拆分编辑器"],
        ["Split Editor Down", "向下拆分编辑器"],
        ["Move Editor", "移动编辑器"],
        ["Pin Editor", "固定编辑器"],
        ["Unpin Editor", "取消固定编辑器"],
        ["Reveal in Explorer", "在资源管理器中显示"],
        ["Copy Path", "复制路径"],
        ["Copy Relative Path", "复制相对路径"],
        ["Rename", "重命名"],
        ["Duplicate", "复制副本"],
        ["Move", "移动"],
        ["Refresh", "刷新"],
        ["Collapse Folders in Explorer", "折叠资源管理器中的文件夹"],

        // --- 搜索 / 命令面板 ---
        ["Show All Commands", "显示所有命令"],
        ["Show and Run Commands", "显示并运行命令"],
        ["Clear Recently Opened", "清除最近打开"],
        ["Go to File...", "转到文件..."],
        ["Go to Symbol in Workspace...", "转到工作区符号..."],
        ["Go to Symbol in Editor...", "转到编辑器符号..."],
        ["Find", "查找"],
        ["Find in Files", "在文件中查找"],
        ["Replace", "替换"],
        ["Replace in Files", "在文件中替换"],
        ["Match Case", "区分大小写"],
        ["Match Whole Word", "全字匹配"],
        ["Use Regular Expression", "使用正则表达式"],
        ["Preserve Case", "保留大小写"],
        ["No results", "无结果"],
        ["No results found.", "未找到结果。"],
        ["Type to search", "输入以搜索"],
        ["Type to filter", "输入以筛选"],
        ["Filter", "筛选"],
        ["Clear Search Results", "清除搜索结果"],

        // --- Git / 源代码管理 ---
        ["Commit", "提交"],
        ["Commit Message", "提交消息"],
        ["Push", "推送"],
        ["Pull", "拉取"],
        ["Fetch", "获取"],
        ["Sync Changes", "同步更改"],
        ["Publish Branch", "发布分支"],
        ["Create Branch", "创建分支"],
        ["Checkout Branch", "检出分支"],
        ["Merge Branch", "合并分支"],
        ["Stage Changes", "暂存更改"],
        ["Unstage Changes", "取消暂存更改"],
        ["Discard Changes", "放弃更改"],
        ["Discard All Changes", "放弃所有更改"],
        ["Open File", "打开文件"],
        ["Open Changes", "打开更改"],
        ["View History", "查看历史"],
        ["Staged Changes", "已暂存更改"],
        ["Changes", "更改"],
        ["Merge Changes", "合并更改"],
        ["Incoming Changes", "传入更改"],
        ["Outgoing Changes", "传出更改"],
        ["Untracked", "未跟踪"],
        ["Modified", "已修改"],
        ["Deleted", "已删除"],
        ["Added", "已添加"],
        ["Renamed", "已重命名"],
        ["Branch", "分支"],
        ["Branches", "分支"],
        ["Remote", "远程"],
        ["Remotes", "远程"],

        // --- 扩展 / 市场 ---
        ["Install Extension", "安装扩展"],
        ["Uninstall Extension", "卸载扩展"],
        ["Disable Extension", "禁用扩展"],
        ["Enable Extension", "启用扩展"],
        ["Extension Settings", "扩展设置"],
        ["Extension Details", "扩展详情"],
        ["Extension Pack", "扩展包"],
        ["Recommended", "推荐"],
        ["Recommendations", "推荐"],
        ["Recently Updated", "最近更新"],
        ["Search Extensions in Marketplace", "在市场中搜索扩展"],
        ["Show Installed Extensions", "显示已安装扩展"],
        ["Show Recommended Extensions", "显示推荐扩展"],
        ["Reload Required", "需要重新加载"],

        // --- 状态 / 对话框 ---
        ["In Progress", "进行中"],
        ["Queued", "已排队"],
        ["Complete", "完成"],
        ["Completed", "已完成"],
        ["Canceled", "已取消"],
        ["Cancelled", "已取消"],
        ["Skipped", "已跳过"],
        ["Unavailable", "不可用"],
        ["Available", "可用"],
        ["Signed in", "已登录"],
        ["Sign in", "登录"],
        ["Sign out", "退出登录"],
        ["Authentication", "身份验证"],
        ["Authorize", "授权"],
        ["Permissions", "权限"],
        ["Allow", "允许"],
        ["Deny", "拒绝"],
        ["Replace", "替换"],
        ["Overwrite", "覆盖"],
        ["Discard", "放弃"],
        ["Close Anyway", "仍然关闭"],
        ["Quit Anyway", "仍然退出"],
        ["Reload Anyway", "仍然重新加载"],
        ["Don't Save", "不保存"],
        ["Save Anyway", "仍然保存"],
        ["Try Again", "重试"],
        ["Open Settings", "打开设置"],
        ["Open Log", "打开日志"],
        ["Show Logs", "显示日志"],
        ["Report Issue", "报告问题"],
        ["Troubleshoot Issue", "排查问题"],
        ["Diagnostics", "诊断"],
        ["Details", "详情"],
        ["More Actions...", "更多操作..."],
        ["Collapse All", "全部折叠"],
        ["Expand All", "全部展开"],
        ["Select Box", "选择框"],
        ["Application Menu", "应用程序菜单"],
        ["Close Dialog", "关闭对话框"],
        ["Unbound", "未绑定"],
        ["Today", "今天"],
        ["Yesterday", "昨天"],
        ["now", "现在"]
    ];

    for (var bc = 0; bc < BuChong_CiDian.length; bc++) {
        FanYi_CiDian.set(BuChong_CiDian[bc][0], BuChong_CiDian[bc][1]);
    }

    var Agent_Ye_CiDian = [
        // --- Agents 设置页 ---
        ["Max Tab Count", "最大标签页数量"],
        ["Send after current message", "当前消息后发送"],
        ["Stop & send right away", "停止并立即发送"],
        ["Code Block Word Wrap", "代码块自动换行"],
        ["Usage Summary", "用量摘要"],
        ["Agent Autocomplete", "智能体自动补全"],
        ["Follow-Up Prompt Suggestions", "后续提示建议"],
        ["Tips", "提示"],
        ["Auto-Approve Mode Transitions", "自动批准模式切换"],
        ["Open Agents Window on startup", "启动时打开智能体窗口"],
        ["Compact Terminal Tool Calls", "紧凑显示终端工具调用"],
        ["Keep this computer awake", "保持此电脑唤醒"],
        ["Explore subagent model", "探索子智能体模型"],
        ["Auto-Accept Web Search", "自动接受网页搜索"],
        ["Hierarchical Cursor Ignore", "分层 Cursor 忽略规则"],
        ["Ignore Symlinks in Cursor Ignore Search", "Cursor 忽略搜索中跳过符号链接"],
        ["Jump to Next Diff on Accept", "接受后跳到下一个差异"],
        ["Auto Format on Agent Finish", "智能体完成后自动格式化"],
        ["Legacy Terminal Tool", "旧版终端工具"],
        ["Toolbar on Selection", "选中文本时显示工具栏"],
        ["Auto-Parse Links", "自动解析链接"],
        ["Preview Box for Terminal", "终端预览框"],
        ["Submit Keywords", "提交关键词"],
        ["Browser Protection", "浏览器保护"],
        ["File-Deletion Protection", "文件删除保护"],
        ["External-File Protection", "外部文件保护"],
        ["Browser Protection", "浏览器保护"],
        ["Auto-Run Network Access", "自动运行网络访问"],
        ["sandbox.json Only", "仅 sandbox.json"],
        ["sandbox.json + Defaults", "sandbox.json + 默认值"],
        ["Allow All", "全部允许"],
        ["Smart Allowlist", "智能白名单"],
        ["Command Allowlist", "命令白名单"],
        ["Command Blocklist", "命令阻止列表"],
        ["Command Denylist", "命令拒绝列表"],
        ["MCP Allowlist", "MCP 白名单"],
        ["MCP Tools Protection", "MCP 工具保护"],
        ["Allowlist options", "白名单选项"],
        ["Change run mode", "更改运行模式"],
        ["Always run", "始终运行"],
        ["Always Run", "始终运行"],
        ["Always Run Selected", "始终运行所选项"],
        ["Open in Terminal Pane", "在终端面板中打开"],
        ["Copy Command", "复制命令"],
        ["Shell command options", "Shell 命令选项"],
        ["Autorun mode options", "自动运行模式选项"],
        ["About Allowlist", "关于白名单"],
        ["Run Everything Mode Warning", "运行所有模式警告"],
        ["Auto-review Tray Nudge", "自动审查托盘提示"],
        ["Shell Approval Auto-review Checkbox", "Shell 批准自动审查复选框"],
        ["Shell Approval Auto-review Nudge", "Shell 批准自动审查提示"],
        ["Deprecated Feature:", "已弃用功能："],
        ["Approvals & Execution for commands, MCP and more", "命令、MCP 等的批准与执行"],
        ["Start Agent Review on Commit", "提交后启动智能体审查"],
        ["Auto-Run On Agent Finish", "智能体完成后自动运行"],
        ["Include Submodules in Agent Review", "智能体审查包含子模块"],
        ["Include Untracked Files in Agent Review", "智能体审查包含未跟踪文件"],
        ["Default Approach", "默认方式"],
        ["Quick", "快速"],
        ["Deep", "深度"],
        ["Attribution", "署名"],
        ["Commit Attribution", "提交署名"],
        ["PR Attribution", "PR 署名"],
        ["Branch Prefix", "分支前缀"],
        ["Fetch Domain Allowlist", "抓取域名白名单"],
        ["Completion Sound", "完成提示音"],
        ["Review Provider", "审查提供方"],
        ["PR Link Destination", "PR 链接目标"],
        ["Inside Cursor", "在 Cursor 内打开"],
        ["Default browser", "默认浏览器"],
        ["Cursor Review", "Cursor 审查"],
        ["Team default", "团队默认值"],
        ["Pull Requests", "拉取请求"],
        ["Switch", "切换"],

        // --- Agents 设置页说明 ---
        ["Limit how many chat tabs can be open at once", "限制可同时打开的聊天标签页数量"],
        ["Adjust the default behavior of sending a message while Agent is running", "调整智能体运行时发送消息的默认行为"],
        ["Wrap long lines in Agent chat code blocks", "在智能体聊天代码块中自动换行长行"],
        ["When to show the usage summary at the bottom of the chat pane", "何时在聊天面板底部显示用量摘要"],
        ["Contextual suggestions while prompting Agent", "向智能体输入提示时显示上下文建议"],
        ["Suggest a follow-up for the Agent", "为智能体建议后续提示"],
        ["Show rotating tips on the empty screen", "在空白页面显示轮换提示"],
        ["Allow Agent to switch modes without asking first, such as Agent to Plan or Agent to Debug. When off, Cursor asks before switching.", "允许智能体无需先询问即可切换模式，例如从智能体模式切到计划或调试。关闭时，Cursor 会在切换前询问。"],
        ["When launching Cursor, open Agents Window by default", "启动 Cursor 时默认打开智能体窗口"],
        ["Show terminal commands in compact view by default", "默认以紧凑视图显示终端命令"],
        ["Allow agents on this machine to be controlled remotely from mobile and web", "允许从移动端和网页远程控制此机器上的智能体"],
        ["Prevent sleep when this computer is plugged in and Remote Control is enabled", "接通电源且启用远程控制时阻止此电脑休眠"],
        ["The Explore subagent is used to do initial research for the main agent", "探索子智能体用于为主智能体做初步研究"],
        ["Show inline diff decorations in the editor instead of only showing changes in the review panel", "在编辑器中显示内联差异装饰，而不仅在审查面板中显示更改"],
        ["Automatically format files when the agent finishes", "智能体完成后自动格式化文件"],
        ["Use the legacy terminal tool in agent mode, for use on systems with unsupported shell configurations", "在智能体模式中使用旧版终端工具，适用于不支持当前 shell 配置的系统"],
        ["Show Add to Chat & Quick Edit buttons when selecting code", "选择代码时显示添加到聊天和快速编辑按钮"],
        ["Use themed background colors for inline code diffs", "为内联代码差异使用主题背景色"],
        ["Use a preview box instead of streaming responses directly into the shell", "使用预览框，而不是直接把响应流式写入 shell"],
        ["Custom keywords that trigger auto-submit in voice mode. Only single words (no spaces) are allowed. Punctuation and capitalization are ignored.", "在语音模式中触发自动提交的自定义关键词。只允许单个单词（不能有空格）。标点和大小写会被忽略。"],
        ["Choose how Agents run tools like command execution, MCP, and file writes.", "选择智能体如何运行命令执行、MCP、文件写入等工具。"],
        ["Agent will ask for approval before running tools.", "智能体会在运行工具前请求批准。"],
        ["Commands that are allowlisted will run automatically.", "白名单中的命令会自动运行。"],
        ["Many commands will run automatically inside the sandbox, and you can also allowlist other actions.", "许多命令会在沙箱中自动运行，你也可以将其他操作加入白名单。"],
        ["A classifier will run for each action and decide whether it's safe to execute this command. Allowlists are still respected.", "分类器会为每个操作判断执行该命令是否安全。白名单仍然有效。"],
        ["Many commands will run automatically inside the sandbox, and a classifier will run for the actions that cannot run in the sandbox. Allowlists are still respected.", "许多命令会在沙箱中自动运行；无法在沙箱中运行的操作会交给分类器判断。白名单仍然有效。"],
        ["All commands will run without approval, classification or sandboxing.", "所有命令都将在无批准、无分类、无沙箱的情况下运行。"],
        ["Sandboxing is disabled by your admin.", "沙箱已被管理员禁用。"],
        ["Control which network requests are allowed when commands run in the sandbox. Edit allowed/denied domains in sandbox.json in your workspace.", "控制命令在沙箱中运行时允许哪些网络请求。可在工作区的 sandbox.json 中编辑允许/拒绝的域名。"],
        ["Use AI-powered command classification to intelligently match commands against allowlist patterns and suggest sandbox modes", "使用 AI 命令分类智能匹配白名单模式，并建议沙箱模式"],
        ["Commands that can run automatically", "可以自动运行的命令"],
        ["Commands that always require approval, even when Auto mode would run them automatically", "始终需要批准的命令，即使自动模式本来会自动运行它们"],
        ["Commands that can't run automatically", "不能自动运行的命令"],
        ["MCP tools that can run automatically. Format: 'server:tool', 'server:*' for all tools from a server, '*:tool' for a tool from any server, or *:* for all tools from all servers", "可以自动运行的 MCP 工具。格式：'server:tool'、'server:*' 表示某服务器的所有工具、'*:tool' 表示任意服务器的某个工具，或 *:* 表示所有服务器的所有工具"],
        ["Prevent Agent from automatically running MCP tools", "阻止智能体自动运行 MCP 工具"],
        ["Prevent Agent from deleting files automatically", "阻止智能体自动删除文件"],
        ["Prevent Agent from creating or modifying files outside of the workspace automatically", "阻止智能体自动创建或修改工作区外的文件"],
        ["You can configure Shell, MCP and Fetch allowlists for Auto mode. However, Auto works well without these.", "你可以为自动模式配置 Shell、MCP 和抓取白名单。不过，没有这些配置自动模式也能正常工作。"],
        ["The command denylist is often bypassable, providing a false sense of security. Consider using the allowlist approach instead for better security.", "命令拒绝列表经常可以被绕过，会带来虚假的安全感。建议改用白名单方式以获得更好的安全性。"],
        ["Automatically review your changes for issues after each commit", "每次提交后自动审查更改中的问题"],
        ["Automatically run Review when Agent finishes and has made file changes", "智能体完成且修改了文件后自动运行审查"],
        ["Include changes from Git submodules in the review", "审查中包含 Git 子模块的更改"],
        ["Include untracked files (new files not yet added to Git) in the review", "审查中包含未跟踪文件（尚未加入 Git 的新文件）"],
        ["Choose between quick or more thorough, higher-cost analysis", "选择快速分析，或更彻底但成本更高的分析"],
        ["Prefix for new branches created by Agent (e.g., cursor/, username/)", "智能体创建新分支时使用的前缀（例如 cursor/、username/）"],
        ["Allow Agent to fetch content from URLs", "允许智能体从 URL 抓取内容"],
        ["Domains that Agent can fetch from automatically. Use '*' for all domains, '*.example.com' for wildcard subdomains.", "智能体可以自动抓取的域名。使用 '*' 表示所有域名，'*.example.com' 表示通配子域名。"],
        ["Mark Agent commits as 'Made with Cursor'", "将智能体提交标记为“Made with Cursor”"],
        ["Mark pull requests as made with Cursor", "将拉取请求标记为由 Cursor 创建"],
        ["Show warning-level in-app toasts", "显示警告级别的应用内提示"],
        ["See warnings and tips that you’ve hidden", "查看你隐藏过的警告和提示"],
        ["Hooks let you run custom scripts at specific points during the agent's execution to modify behavior, enforce policies, or add custom logging.", "钩子允许你在智能体执行过程中的特定时刻运行自定义脚本，用来修改行为、执行策略或添加自定义日志。"],
        ["Subagent model overrides will only be used in Max Mode", "子智能体模型覆盖仅在 Max 模式下使用"],
        ["Max Mode required", "需要 Max 模式"],

        // --- Agents 窗口 / 工具选择器 ---
        ["All Tasks", "所有任务"],
        ["Working", "进行中"],
        ["Blocked", "已阻塞"],
        ["Everything on the board", "面板上的所有内容"],
        ["Ready with dependencies satisfied", "依赖已满足，可以开始"],
        ["Waiting on a dependency or cycle", "正在等待依赖或循环"],
        ["No live orchestration yet.", "暂无实时编排。"],
        ["Context view", "上下文视图"],
        ["No context has been added yet.", "尚未添加上下文。"],
        ["Needs attention", "需要注意"],
        ["Handed off", "已交接"],
        ["Project sections", "项目分区"],
        ["Filter tasks", "筛选任务"],
        ["Project filters", "项目筛选器"],
        ["No project agents have access yet.", "还没有项目智能体获得访问权限。"],
        ["No MCP tools are connected yet.", "还没有连接 MCP 工具。"],
        ["Search MCP servers...", "搜索 MCP 服务器..."],
        ["Loading MCP servers...", "正在加载 MCP 服务器..."],
        ["No MCP servers", "没有 MCP 服务器"],
        ["No servers match your search", "没有服务器匹配你的搜索"],
        ["No MCP servers available", "没有可用的 MCP 服务器"],
        ["Open MCP Settings", "打开 MCP 设置"],
        ["Models", "模型"],
        ["Loading skills...", "正在加载技能..."],
        ["No skills available", "没有可用技能"],
        ["Model selection", "模型选择"],
        ["Add agents, context, tools", "添加智能体、上下文、工具"],
        ["Add agents, context, tools...", "添加智能体、上下文、工具..."],
        ["Modes, skills, MCPs and more", "模式、技能、MCP 等"],
        ["Slash commands", "斜杠命令"],
        ["No commands found", "未找到命令"],
        ["Message Cursor", "给 Cursor 发消息"],
        ["Send message", "发送消息"],
        ["Stop generation", "停止生成"],
        ["Image preview", "图片预览"],
        ["Attached image", "已附加图片"],
        ["Attached video", "已附加视频"],
        ["View image", "查看图片"],
        ["Remove image", "移除图片"],
        ["Open video", "打开视频"],
        ["Remove video", "移除视频"],
        ["Select Folder", "选择文件夹"],
        ["Connection Failed", "连接失败"],
        ["SSH host", "SSH 主机"],
        ["SSH Hostname", "SSH 主机名"],
        ["Type in a host like user@host or select from SSH config", "输入 user@host 这样的主机，或从 SSH 配置中选择"],
        ["Establishing SSH connection", "正在建立 SSH 连接"],
        ["Establishing WSL connection", "正在建立 WSL 连接"],
        ["Resize sidebar", "调整侧边栏大小"],
        ["Tab actions", "标签页操作"],
        ["Rename tab", "重命名标签页"],
        ["Tab name", "标签页名称"],
        ["Copy link", "复制链接"]
    ];

    for (var ac = 0; ac < Agent_Ye_CiDian.length; ac++) {
        FanYi_CiDian.set(Agent_Ye_CiDian[ac][0], Agent_Ye_CiDian[ac][1]);
    }

    var CanLiu_JingZhun_CiDian = [
        // --- 顶部菜单 ---
        ["Browser", "浏览器"],
        ["Files", "文件"],
        ["Zoom In", "放大"],
        ["Zoom Out", "缩小"],
        ["Reset Zoom", "重置缩放"],

        // --- 设置导航 ---
        ["Search Settings", "搜索设置"],
        ["Worktrees", "工作树"],
        ["Tools & MCPs", "工具与 MCP"],

        // --- Appearance ---
        ["Follow System Color Scheme", "跟随系统配色方案"],
        ["Match the active theme to your OS dark/light setting", "将当前主题匹配到操作系统的深色/浅色设置"],
        ["Light Theme", "浅色主题"],
        ["Dark Theme", "深色主题"],
        ["Manage Themes", "管理主题"],
        ["Create your own themes, tweak the vibe, and import your favorites", "创建您自己的主题、调整风格并导入您喜欢的主题"],
        ["Reduce Motion", "减少动效"],
        ["Minimize interface animations. System follows your OS preference.", "最小化界面动画。系统将遵循您操作系统的偏好设置。"],
        ["System", "系统"],

        // --- Plan & Usage ---
        ["CURRENT PLAN", "当前计划"],
        ["Included in Ultra Plan", "Ultra 计划包含内容"],
        ["On-demand spending is currently disabled", "按需消费当前已禁用"],
        ["Set a fixed amount or make it unlimited.", "设置固定金额或设为无限制。"],

        // --- Agent ---
        ["Run Mode", "运行模式"],
        ["Allow Agent to search the internet to get related info", "允许 Agent 搜索互联网以获取相关信息"],
        ["Prevent Agent from automatically running Browser tools", "阻止 Agent 自动运行浏览器工具"],
        ["Prevent Agent from automatically running Browser tools (controlled by admin)", "阻止 Agent 自动运行浏览器工具（由管理员控制）"],
        ["⚠️ Use with caution. Skip symlinks during .cursorignore file discovery. Only enable if your repository has many symlinks and all .cursorignore files are reachable without them", "⚠️ 谨慎使用。跳过 .cursorignore 文件发现过程中的符号链接。仅当您的仓库包含大量符号链接且无需通过它们就能访问所有 .cursorignore 文件时才启用此功能"],

        // --- Code Completion ---
        ["Code Completion", "代码补全"],
        ["Cursor Tab", "Cursor 智能补全"],
        ["Context-aware, multi-line suggestions around your cursor based on recent edits", "根据您最近的编辑，在光标周围提供上下文感知的多行建议"],
        ["Accept the next word of a suggestion via Ctrl+RightArrow", "使用 Ctrl+右箭头键接受建议的下一个单词"],
        ["Allow Tab to trigger while in a comment region", "允许在注释区域中按 Tab 键触发建议"],
        ["Suggest edits like new lines and indentation that modify whitespace only", "提供仅修改空白区域（如换行和缩进）的建议"],
        ["Automatically import necessary modules for TypeScript", "自动为 TypeScript 导入必要的模块"],
        ["Ignored Files", "忽略的文件"],
        ["Glob patterns for files where Cursor Tab will not suggest", "Cursor 智能补全不会提供建议的文件匹配模式（Glob）"],
        ["e.g., *.md, **/generated/**", "例如：*.md, **/generated/**"],

        // --- Worktrees ---
        ["Cleanup", "清理"],
        ["Cursor periodically removes old worktrees to free disk space. Tune how aggressively cleanup runs.", "Cursor 会定期移除旧的工作树以释放磁盘空间。调整清理运行的积极程度。"],
        ["Max worktrees", "最大工作树数量"],
        ["Maximum number of Cursor-managed worktrees to retain across all workspaces. Older worktrees are removed first.", "所有工作区中保留的 Cursor 管理工作树的最大数量。较早的工作树会被优先移除。"],
        ["Max total size (GB)", "最大总大小 (GB)"],
        ["Maximum total size in GB across all Cursor-managed worktrees. Set to 0 to disable the size limit.", "所有 Cursor 管理工作树的最大总大小（GB）。设置为 0 可禁用大小限制。"],
        ["Cursor-managed worktrees", "Cursor 管理的工作树"],
        ["No Cursor-managed worktrees on this machine.", "当前机器上没有 Cursor 管理的工作树。"],

        // --- Plugins / Rules / Skills / Subagents ---
        ["Extend Cursor with Skills, Rules, Agents, Hooks, and MCPs", "使用技能、规则、Agent、钩子和 MCP 扩展 Cursor"],
        ["Browse Marketplace", "浏览市场"],
        ["Provide domain-specific knowledge and workflows for the agent", "为 Agent 提供特定领域的知识和工作流"],
        ["Team", "团队"],
        ["Include third-party Plugins, Skills, and other configs", "包含第三方插件、技能和其他配置"],
        ["Automatically import agent configs from other tools", "自动从其他工具导入 Agent 配置"],
        ["Use Rules to guide agent behavior, like enforcing best practices or coding standards. Rules can be applied always, by file path, or manually.", "使用规则引导 Agent 行为，例如强制执行最佳实践或编码标准。规则可以始终应用、按文件路径应用或手动应用。"],
        ["Skills are specialized capabilities that help the agent accomplish specific tasks. Skills will be invoked by the agent when relevant or can be triggered manually with / in chat.", "技能是帮助 Agent 完成特定任务的专属能力。Agent 会在相关时调用技能，也可以在聊天中通过 / 手动触发。"],
        ["Create specialized agents for complex tasks. Subagents can be invoked by the agent to handle focused work in parallel.", "为复杂任务创建专属 Agent。Agent 可以调用子智能体并行处理专注的工作。"],
        ["Retrieve up-to-date documentation for software libraries, frameworks, and components via the Context7 API.", "通过 Context7 API 检索软件库、框架和组件的最新文档。"],
        ["Helps users discover and install agent skills when they ask questions like \"how do I do X\", \"find a skill for X\", \"is there a skill that can...\", or express interest in extending capabilities.", "当用户询问“如何做 X”“查找用于 X 的技能”“是否有技能可以...”或表达扩展能力的意图时，帮助发现和安装 Agent 技能。"],
        ["Use when exploring unfamiliar codebases, before searching for code, or after editing files. Builds a structural AST index (classes, functions, imports, call graph) from 12 languages via tree-sitter.", "用于探索陌生代码库、搜索代码前或编辑文件后。通过 tree-sitter 为 12 种语言构建结构化 AST 索引（类、函数、导入、调用图）。"],
        ["Forces the laziest solution that actually works, simplest, shortest, most minimal.", "强制采用真正可行、最简单、最短、最小化的方案。"],
        ["Pre-process and orchestrate every user request before execution.", "在执行前预处理并编排每个用户请求。"],

        // --- Tools & MCPs ---
        ["Manage View", "管理视图"],
        ["Wait for MCP Authentication", "等待 MCP 身份验证"],
        ["Wait indefinitely to authenticate when prompted. When off, skip authentication prompts after 30 seconds.", "提示时无限期等待身份验证。关闭时，30 秒后跳过身份验证提示。"],
        ["Browser Automation", "浏览器自动化"],
        ["Connected to Browser Tab", "已连接到浏览器标签页"],
        ["Show Localhost Links in Browser", "在浏览器中显示 Localhost 链接"],
        ["Automatically open localhost links in the Browser Tab", "在浏览器标签页中自动打开 localhost 链接"],
        ["Open Web Links in Browser", "在浏览器中打开网页链接"],
        ["打开 Web Links in Browser", "在浏览器中打开网页链接"],
        ["Automatically open http and https links in the Browser Tab", "在浏览器标签页中自动打开 http 和 https 链接"],
        ["Home MCP Servers", "Home MCP 服务器"],
        ["Servers available from Home.", "从 Home 可用的服务器。"],
        ["Error - Show Output", "错误 - 显示输出"],
        ["New MCP Server", "新建 MCP 服务器"],
        ["Add a Custom MCP Server", "添加自定义 MCP 服务器"],
        ["Team MCP Servers", "团队 MCP 服务器"],
        ["Configured in the dashboard", "在仪表盘中配置"],
        ["No Team MCP Servers", "没有团队 MCP 服务器"],
        ["Configure MCP servers in the dashboard to make them available in Cursor on desktop and in the cloud.", "在仪表盘中配置 MCP 服务器，使其在桌面端和云端的 Cursor 中可用。"],
        ["Configure Team MCP Servers", "配置团队 MCP 服务器"],

        // --- Hooks / Indexing / Network / Beta ---
        ["Configured Hooks", "已配置的钩子"],
        ["User config", "用户配置"],
        ["Execution Log", "执行日志"],
        ["No hook executions yet", "暂无钩子执行记录"],
        ["Automatically index any new folders with fewer than 10,000 files", "自动索引文件数少于 10,000 个的新文件夹"],
        ["HTTP/2 is recommended for low-latency streaming. In some corporate proxy and VPN environments, the compatibility mode may need to be lowered.", "建议使用 HTTP/2 以进行低延迟流式传输。在某些公司代理和 VPN 环境中，可能需要降低兼容模式。"],
        ["Required Domains", "所需域名"],
        ["These domains must be accessible for Cursor to function. Add them to your firewall or proxy allowlist.", "Cursor 必须能够访问这些域名才能正常工作。请将它们添加到您的防火墙或代理白名单中。"],
        ["Copy Domains", "复制域名"],
        ["Check network connectivity to all Cursor services", "检查与所有 Cursor 服务的网络连接"],
        ["Run Diagnostic", "运行诊断"],
        ["By default, get notifications for stable updates. In Early Access, pre-release builds may be unstable for production work.", "默认接收稳定版本更新的通知。在早期访问版本中，预发布版本可能不稳定，不适合用于生产工作。"]
    ];

    for (var cc = 0; cc < CanLiu_JingZhun_CiDian.length; cc++) {
        FanYi_CiDian.set(CanLiu_JingZhun_CiDian[cc][0], CanLiu_JingZhun_CiDian[cc][1]);
    }

    // ========== 正则模式翻译 ==========
    var MoShi_FanYi = [
        [/^(\d+) requests? remaining$/i, "$1 次请求剩余"],
        [/^(\d+) of (\d+) requests?$/i, "$1 / $2 次请求"],
        [/^(\d+) premium requests?$/i, "$1 次高级请求"],
        [/^(\d+) files? indexed$/i, "$1 个文件已索引"],
        [/^Indexing (\d+) files?$/i, "正在索引 $1 个文件"],
        [/^(\d+) errors?$/i, "$1 个错误"],
        [/^(\d+) warnings?$/i, "$1 个警告"],
        [/^Version (.+)$/i, "版本 $1"],
        [/^(\d+) tools?$/i, "$1 个工具"],
        [/^(\d+) resources?$/i, "$1 个资源"],
        [/^(\d+) prompts?$/i, "$1 个提示词"],
        [/^Updated (.+) ago$/i, "$1前更新"],
        [/^(\d+) seconds? ago$/i, "$1 秒前"],
        [/^(\d+) minutes? ago$/i, "$1 分钟前"],
        [/^(\d+) hours? ago$/i, "$1 小时前"],
        [/^(\d+) days? ago$/i, "$1 天前"],
        [/^(\d+) hooks?$/i, "$1 个钩子"],
        [/^(\d+) rules?$/i, "$1 条规则"],
        [/^(\d+) skills?$/i, "$1 个技能"],
        [/^(\d+) commands?$/i, "$1 个命令"],
        [/^(\d+) subagents?$/i, "$1 个子智能体"],
        [/^(\d+) automations?$/i, "$1 个自动化"],
        [/^View all \((\d+)\)$/i, "查看全部（$1）"],
        [/^(\d+) results?$/i, "$1 个结果"],
        [/^(\d+) changed files?$/i, "$1 个已更改文件"],
        [/^(\d+) files? changed$/i, "$1 个文件已更改"],
        [/^(\d+) additions?$/i, "$1 处新增"],
        [/^(\d+) deletions?$/i, "$1 处删除"],
        [/^(\d+) selected$/i, "已选择 $1 项"],
        [/^(\d+) items?$/i, "$1 项"],
        [/^(\d+) branches?$/i, "$1 个分支"],
        [/^(\d+) commits?$/i, "$1 个提交"],
        [/^(\d+) repositories?$/i, "$1 个仓库"],
        [/^(\d+) projects?$/i, "$1 个项目"],
        [/^(\d+) workspaces?$/i, "$1 个工作区"],
        [/^(\d+) agents?$/i, "$1 个智能体"],
        [/^(\d+) chats?$/i, "$1 个聊天"],
        [/^(\d+) conversations?$/i, "$1 个对话"],
        [/^(\d+) seconds?$/i, "$1 秒"],
        [/^(\d+) minutes?$/i, "$1 分钟"],
        [/^(\d+) hours?$/i, "$1 小时"],
        [/^(\d+) days?$/i, "$1 天"],
        [/^(\d+) weeks?$/i, "$1 周"],
        [/^(\d+) months?$/i, "$1 个月"],
        [/^(\d+) years?$/i, "$1 年"],
        [/^(\d+) weeks? ago$/i, "$1 周前"],
        [/^(\d+) months? ago$/i, "$1 个月前"],
        [/^(\d+) years? ago$/i, "$1 年前"],
        [/^No (.+) found\.?$/i, "未找到 $1"],
        [/^Ultra Plan \$(\d+)\/mo$/i, "Ultra 计划 $$$1/月"],
        [/^(.+) Plan \$(\d+)\/mo$/i, "$1 计划 $$$2/月"],
        [/^Resets on (.+) \((\d+) days?\)$/i, "于 $1 重置（$2 天）"],
        [/^(\d+)% Auto and (\d+)% API used$/i, "自动使用 $1%，API 使用 $2%"],
        [/^Included in (.+) Plan$/i, "$1 计划包含内容"],
        [/^Configured Hooks \((\d+)\)$/i, "已配置的钩子（$1）"],
        [/^(.+) MCP Servers$/i, "$1 MCP 服务器"],
        [/^No (.+) MCP Servers$/i, "没有 $1 MCP 服务器"],
        [/^(.+) MCP Server$/i, "$1 MCP 服务器"],
        [/^Accept the next word of a suggestion via (.+)$/i, "使用 $1 接受建议的下一个单词"],
        [/^Use with caution\. Skip symlinks during \.cursorignore file discovery\. Only enable if your repository has many symlinks and all \.cursorignore files are reachable without them(.+)?$/i, "谨慎使用。跳过 .cursorignore 文件发现过程中的符号链接。仅当您的仓库包含大量符号链接且无需通过它们就能访问所有 .cursorignore 文件时才启用此功能。"],
        [/^Submit with (.+)Enter$/i, "使用 $1Enter 提交"],
        [/^When enabled, (.+)Enter submits chat and Enter inserts a newline$/i, "启用后，$1Enter 提交聊天，Enter 插入换行"],
        [/^Preview Box for Terminal (.+)K$/i, "终端 $1K 预览框"],
        [/^Show a hint for (.+)K in the Terminal$/i, "在终端中显示 $1K 提示"],
        [/^Automatically parse links when pasted into Quick Edit \((.+)K\) input$/i, "粘贴到快速编辑（$1K）输入框时自动解析链接"],
        [/^Autorun mode: (.+)$/i, "自动运行模式：$1"],
        [/^Always run selected commands \((.+)\)$/i, "始终运行所选命令（$1）"],
        [/^Always run these commands \((.+)\)$/i, "始终运行这些命令（$1）"],
        [/^Allowlist controls are set by (.+)\. Dashboard values apply for auto-run fields omitted by that file\.$/i, "白名单控制由 $1 设置。该文件未指定的自动运行字段会使用控制台值。"],
        [/^Allowlist and approval behavior are set by (.+)\. Run Everything is disabled while that file defines allowlists or a restrictive approvalMode\.$/i, "白名单和批准行为由 $1 设置。当该文件定义白名单或限制性 approvalMode 时，“运行所有”会被禁用。"],
        [/^Turn on Remote Control to keep this computer awake$/i, "打开远程控制以保持此电脑唤醒"],
        [/^Enabled by Run Everything Auto-Run Mode: Agent bypasses approval prompts for tools including Web Search\.$/i, "已由“运行所有”自动运行模式启用：智能体会绕过包括网页搜索在内的工具批准提示。"],
        [/^Enabled by Run Everything Auto-Run Mode\.$/i, "已由“运行所有”自动运行模式启用。"],
        [/^Disabled by your team admin\.$/i, "已被团队管理员禁用。"],
        [/^Step (\d+) of (\d+)$/i, "第 $1 步，共 $2 步"],
        [/^(\d+)% complete$/i, "已完成 $1%"],
        [/^Open video (.+)$/i, "打开视频 $1"],
        [/^Failed to connect to (.+)\. Check the logs below for details\.$/i, "无法连接到 $1。请查看下面的日志了解详情。"],
        [/^Establishing SSH connection to (.+)…$/i, "正在建立到 $1 的 SSH 连接…"],
        [/^Establishing WSL connection to (.+)…$/i, "正在建立到 $1 的 WSL 连接…"],
        [/^Search (.+)$/i, "搜索 $1"],
        [/^Select (.+)$/i, "选择 $1"],
        [/^Open (.+)$/i, "打开 $1"],
        [/^Close (.+)$/i, "关闭 $1"],
        [/^Create (.+)$/i, "创建 $1"],
        [/^Delete (.+)$/i, "删除 $1"],
        [/^Remove (.+)$/i, "移除 $1"],
        [/^Update (.+)$/i, "更新 $1"],
    ];

    // ========== 翻译引擎 ==========
    var TiaoGuo_XuanZeQi = '.monaco-editor, .overflow-guard, .view-lines, .editor-scrollable, .inputarea, .rename-input';
    var TiaoGuo_BiaoQian = new Set(['TEXTAREA', 'INPUT', 'SCRIPT', 'STYLE', 'CODE', 'PRE', 'NOSCRIPT']);
    var ShuXing_Ming = ['title', 'aria-label', 'aria-description', 'aria-placeholder', 'placeholder', 'alt', 'label', 'data-tooltip', 'data-tooltip-content', 'data-original-title'];

    function FanYi_ZiFuChuan(value) {
        if (!value) return null;
        var trimmed = value.trim();
        if (!trimmed || trimmed.length > 500) return null;
        if (/^[\d\s.,;:!?@#$%^&*()\-+=<>\/\\|~`'"\[\]{}]+$/.test(trimmed)) return null;
        if (/[一-鿿]/.test(trimmed) && (trimmed.match(/[一-鿿]/g) || []).length > trimmed.length * 0.3) return null;

        var prefix = value.substring(0, value.indexOf(trimmed));
        var suffix = value.substring(value.indexOf(trimmed) + trimmed.length);
        var key = trimmed.replace(/&&/g, '');
        var variants = [trimmed, key, key.replace(/…/g, '...')];
        if (key.endsWith('...')) variants.push(key.slice(0, -3));
        if (key.endsWith(':')) variants.push(key.slice(0, -1));

        for (var v = 0; v < variants.length; v++) {
            if (FanYi_CiDian.has(variants[v])) {
                return prefix + FanYi_CiDian.get(variants[v]) + suffix;
            }
        }

        var suffixMap = [
            [" (controlled by admin)", "（由管理员控制）"],
            [" (Deprecated)", "（已弃用）"],
            [" - DEPRECATED", " - 已弃用"]
        ];
        for (var sm = 0; sm < suffixMap.length; sm++) {
            if (key.endsWith(suffixMap[sm][0])) {
                var base = key.slice(0, -suffixMap[sm][0].length);
                if (FanYi_CiDian.has(base)) {
                    return prefix + FanYi_CiDian.get(base) + suffixMap[sm][1] + suffix;
                }
            }
        }

        var shortcut = key.match(/^(.+?)(\s+(?:Ctrl|Shift|Alt|Command|Option|Windows|Cmd|⌘|⌥|⇧).*)$/);
        if (shortcut && FanYi_CiDian.has(shortcut[1])) {
            return prefix + FanYi_CiDian.get(shortcut[1]) + shortcut[2] + suffix;
        }

        for (var i = 0; i < MoShi_FanYi.length; i++) {
            var pair = MoShi_FanYi[i];
            if (pair[0].test(key)) {
                var result = key.replace(pair[0], pair[1]);
                result = result.replace(/[A-Za-z][A-Za-z &+/-]*/g, function(part) {
                    var clean = part.trim();
                    return FanYi_CiDian.has(clean) ? part.replace(clean, FanYi_CiDian.get(clean)) : part;
                });
                return prefix + result + suffix;
            }
        }

        return null;
    }

    function FanYi_WenBen_JieDian(node) {
        var text = node.textContent;
        if (!text) return;
        var translated = FanYi_ZiFuChuan(text);
        if (translated && translated !== text) node.textContent = translated;
    }

    function FanYi_ShuXing(el) {
        for (var i = 0; i < ShuXing_Ming.length; i++) {
            var val = el.getAttribute(ShuXing_Ming[i]);
            if (val) {
                var translated = FanYi_ZiFuChuan(val);
                if (translated && translated !== val) el.setAttribute(ShuXing_Ming[i], translated);
            }
        }
    }

    function Shi_BianJiQi_QuYu(node) {
        var el = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
        if (!el) return true;
        if (TiaoGuo_BiaoQian.has(el.tagName)) return true;
        try { if (el.closest(TiaoGuo_XuanZeQi)) return true; } catch (e) {}
        return false;
    }

    function FanYi_ZiShu(root) {
        var stack = [root];
        while (stack.length > 0) {
            var node = stack.pop();
            if (node.nodeType === Node.ELEMENT_NODE) {
                if (TiaoGuo_BiaoQian.has(node.tagName)) continue;
                if (node.classList && (node.classList.contains('monaco-editor') || node.classList.contains('overflow-guard') || node.classList.contains('view-lines') || node.classList.contains('editor-scrollable'))) continue;
                if (node.getAttribute('contenteditable') === 'true') continue;
                FanYi_ShuXing(node);
                var children = node.childNodes;
                for (var i = children.length - 1; i >= 0; i--) { stack.push(children[i]); }
            } else if (node.nodeType === Node.TEXT_NODE) {
                if (!Shi_BianJiQi_QuYu(node)) { FanYi_WenBen_JieDian(node); }
            }
        }
    }

    var DaiChuLi_JieDian = [];
    var YiDiaoDu = false;

    function TianJia_DaiChuLi(node) {
        DaiChuLi_JieDian.push(node);
        if (!YiDiaoDu) {
            YiDiaoDu = true;
            requestAnimationFrame(ZhiXing_PiLiang_FanYi);
        }
    }

    function ZhiXing_PiLiang_FanYi() {
        var nodes = DaiChuLi_JieDian;
        DaiChuLi_JieDian = [];
        YiDiaoDu = false;
        for (var i = 0; i < nodes.length; i++) {
            try { FanYi_ZiShu(nodes[i]); } catch (e) {}
        }
    }

    function GuanCha_HuiDiao(mutations) {
        for (var i = 0; i < mutations.length; i++) {
            var m = mutations[i];
            if (m.type === 'childList') {
                var added = m.addedNodes;
                for (var j = 0; j < added.length; j++) {
                    var node = added[j];
                    if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
                        TianJia_DaiChuLi(node);
                    }
                }
            } else if (m.type === 'characterData') {
                if (m.target.nodeType === Node.TEXT_NODE) {
                    TianJia_DaiChuLi(m.target);
                }
            } else if (m.type === 'attributes') {
                TianJia_DaiChuLi(m.target);
            }
        }
    }

    // ========== 初始化 ==========
    function ChuShiHua() {
        var target = document.documentElement || document.body;
        if (!target) { setTimeout(ChuShiHua, 50); return; }

        var GuanChaQi = new MutationObserver(GuanCha_HuiDiao);
        GuanChaQi.observe(target, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ShuXing_Ming });

        setTimeout(function() {
            if (document.body) { FanYi_ZiShu(document.body); }
        }, 500);

        // 增量翻译：前30秒每3秒重新扫描全文档以确保覆盖
        var buFanCiShu = 0;
        var buFanJiShiQi = setInterval(function() {
            buFanCiShu++;
            if (document.body) { FanYi_ZiShu(document.body); }
            if (buFanCiShu >= 10) { clearInterval(buFanJiShiQi); }
        }, 3000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ChuShiHua);
    } else {
        ChuShiHua();
    }
})();
