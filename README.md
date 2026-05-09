# Cursor-ZH 🀄

> Cursor IDE 全界面汉化工具 — 让 Cursor 编辑器全面支持简体中文

[![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-macOS%20%7C%20Windows%20%7C%20Linux-lightgrey)]()

## 为什么需要这个工具？

Cursor 编辑器虽然基于 VS Code，但它**深度修改了底层架构**，导致常规方法无法汉化：

| 问题 | 原因 |
|------|------|
| VS Code 语言包无法生效 | Cursor 移除了 i18n 初始化模块 |
| 语言文件无法访问 | 打包在 `app.asar` 压缩包内 |
| 插件市场被替换 | 扩展验证和加载路径被改写 |

`cursor-i18n` 等工具通过 Electron 协议拦截器实现，但覆盖面有限（仅设置页），且在新版 Cursor 上可能失效。

**Cursor-ZH 采用 workbench.html 直接注入 + MutationObserver 动态翻译**，覆盖 Cursor 全部 UI 界面。

## 覆盖范围

✅ 左侧导航栏（通用、智能体、模型、规则...）  
✅ 设置页面（所有子页面）  
✅ 命令面板（Ctrl+Shift+P）  
✅ 菜单栏（文件、编辑、视图...）  
✅ 对话框和弹窗  
✅ 状态栏和通知  
✅ 侧边栏提示文本  
✅ 500+ 精确翻译 + 正则模式（支持动态文本如 "3 files indexed"）  

⏭️ 自动跳过：代码编辑器区域、终端、输入框、textarea

## 快速开始

### macOS / Linux

```bash
# 一键安装
curl -fsSL https://raw.githubusercontent.com/lz123xiansheng/cursor-zh/main/install.sh | bash
```

### Windows

```powershell
# 一键安装（PowerShell 管理员模式）
irm https://raw.githubusercontent.com/lz123xiansheng/cursor-zh/main/install.bat | iex
```

### 手动安装

```bash
# 1. 下载 cursor_hanhua.js 到 Cursor 的 workbench 目录
# macOS:
cp cursor_hanhua.js "/Applications/Cursor.app/Contents/Resources/app/out/vs/code/electron-sandbox/workbench/"

# 2. 修改 workbench.html，在 </body> 之后添加：
# <script src="./cursor_hanhua.js"></script>

# 3. 更新 product.json 的 SHA256 校验值（见 install.sh 脚本）
```

## 恢复英文原版

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/lz123xiansheng/cursor-zh/main/restore.sh | bash
```

## 原理

```
┌──────────────────────────────────────────────┐
│                 Cursor 启动                    │
├──────────────────────────────────────────────┤
│  workbench.html 加载                           │
│      │                                         │
│      ├── cursor_hanhua.js ← 注入的翻译脚本      │
│      │      │                                  │
│      │      ├── MutationObserver 监听 DOM 变化  │
│      │      ├── TreeWalker 遍历文本节点          │
│      │      ├── 精确匹配 + 正则替换               │
│      │      └── 自动跳过代码编辑器区域            │
│      │                                         │
│      └── workbench.js ← 原始 Cursor 脚本        │
└──────────────────────────────────────────────┘
```

## 文件结构

```
cursor-zh/
├── cursor_hanhua.js    # 核心翻译脚本（注入到 Cursor）
├── install.sh          # macOS/Linux 安装脚本
├── install.bat         # Windows 安装脚本
├── restore.sh          # 恢复脚本
├── LICENSE             # CC BY-NC-SA 4.0
└── README.md
```

## Cursor 更新后

Cursor 每次更新会覆盖 `workbench.html`，需要重新执行安装脚本。

## 常见问题

**Q: 安装后 Cursor 报 "Your installation appears to be corrupt"？**  
A: 安装脚本已自动更新 `product.json` 的 SHA256 校验值，正常情况下不会出现。如果出现，请重新运行安装脚本。

**Q: 部分界面没有翻译？**  
A: 翻译脚本使用 MutationObserver 动态监听，部分延迟加载的 UI 可能需要等待 1-3 秒。如果持续不翻译，欢迎提 Issue。

**Q: 如何添加更多翻译？**  
A: 编辑 `cursor_hanhua.js` 中的 `FanYi_CiDian` 字典和 `MoShi_FanYi` 正则数组，重新运行安装脚本即可。

## 许可

本项目采用 [CC BY-NC-SA 4.0](LICENSE) 许可协议。

**你可以自由地**：
- 分享 — 复制和重新分发本作品
- 改编 — 修改、转换并以本作品为基础进行创作

**但必须遵循**：
- 署名 — 必须给出适当的署名
- 非商业性使用 — 不得将本作品用于商业目的
- 相同方式共享 — 必须使用相同的许可协议

## 致谢

- 翻译词库参考了 [bjrzs/Cursor_chinese](https://github.com/bjrzs/Cursor_chinese) 和社区贡献
- 技术方案受 VS Code 扩展开发文档启发
