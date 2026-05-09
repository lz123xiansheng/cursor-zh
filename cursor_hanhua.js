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
    ];

    // ========== 翻译引擎 ==========
    var TiaoGuo_XuanZeQi = '.monaco-editor, .overflow-guard, .view-lines, .editor-scrollable, .inputarea, .rename-input';
    var TiaoGuo_BiaoQian = new Set(['TEXTAREA', 'INPUT', 'SCRIPT', 'STYLE', 'CODE', 'PRE', 'NOSCRIPT']);

    function FanYi_WenBen_JieDian(node) {
        var text = node.textContent;
        if (!text) return;
        var trimmed = text.trim();
        if (!trimmed || trimmed.length > 500) return;
        if (/^[\d\s.,;:!?@#$%^&*()\-+=<>\/\\|~`'"\[\]{}]+$/.test(trimmed)) return;
        // 已经含大量中文则跳过
        if (/[一-鿿]/.test(trimmed) && (trimmed.match(/[一-鿿]/g) || []).length > trimmed.length * 0.3) return;

        if (FanYi_CiDian.has(trimmed)) {
            var prefix = text.substring(0, text.indexOf(trimmed));
            var suffix = text.substring(text.indexOf(trimmed) + trimmed.length);
            node.textContent = prefix + FanYi_CiDian.get(trimmed) + suffix;
            return;
        }

        for (var i = 0; i < MoShi_FanYi.length; i++) {
            var pair = MoShi_FanYi[i];
            if (pair[0].test(trimmed)) {
                var result = trimmed.replace(pair[0], pair[1]);
                node.textContent = text.replace(trimmed, result);
                return;
            }
        }
    }

    function FanYi_ShuXing(el) {
        var attrs = ['title', 'aria-label', 'placeholder'];
        for (var i = 0; i < attrs.length; i++) {
            var val = el.getAttribute(attrs[i]);
            if (val) {
                var trimmed = val.trim();
                if (FanYi_CiDian.has(trimmed)) {
                    el.setAttribute(attrs[i], FanYi_CiDian.get(trimmed));
                }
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
            }
        }
    }

    // ========== 初始化 ==========
    function ChuShiHua() {
        var target = document.documentElement || document.body;
        if (!target) { setTimeout(ChuShiHua, 50); return; }

        var GuanChaQi = new MutationObserver(GuanCha_HuiDiao);
        GuanChaQi.observe(target, { childList: true, subtree: true, characterData: true });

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
