# 工具清单

工具不用一次全装齐，用到哪一类再挑一个顺手的就行。下面这些都是跨平台比较好用、而且对学生基本免费的选择。

## 编辑器与 IDE

- **[VS Code](https://code.visualstudio.com/)**：最通用的选择，前端、Python、Go、Rust 和远程 SSH 开发都能应付；
- **[JetBrains 全家桶](https://www.jetbrains.com/)**：写 Java（IntelliJ IDEA）、C/C++（CLion）、Go（GoLand）很省心，**在校生凭高校邮箱或学信网验证可以免费申请教育授权**；
- **[Neovim](https://neovim.io/) / [Zed](https://zed.dev/)**：喜欢纯键盘流或者追求原生启动速度可以折腾看看。

## 终端与命令行

- **终端**：Windows 推荐 **Windows Terminal + WSL2（Ubuntu）**；macOS 推荐 **Ghostty**、**iTerm2** 或 **Warp**；
- **几个好用的现代命令行工具**：`ripgrep (rg)` 替代 `grep` 搜代码快很多，`fd` 替代 `find`，`bat` 带高亮看文件，`fzf` 模糊查历史命令和文件，`tldr` 直接看命令最常用的几个示例。

## 接口调试、数据库与容器

- **API 调试**：[Bruno](https://www.usebruno.com/)（开源本地文件存储，方便进 Git）、[Hoppscotch](https://hoppscotch.io/)，或者 Apifox / Postman；
- **数据库客户端**：[DBeaver Community](https://dbeaver.io/)（免费支持主流数据库）、[DataGrip](https://www.jetbrains.com/datagrip/)（学生免费）；
- **Docker 运行环境**：Linux 直接用原生 Docker Engine；macOS 推荐轻巧的 **[OrbStack](https://orbstack.dev/)**（个人非商业免费，比 Docker Desktop 省内存）；Windows 用 Docker Desktop 配 WSL2 后端。

## 笔记与画图

- **笔记**：[Obsidian](https://obsidian.md/)（纯本地 Markdown 文件，不怕丢数据）或 [Notion](https://www.notion.so/)；
- **画图**：[Excalidraw](https://excalidraw.com/)（手绘风架构图和流程图很好看）、[draw.io](https://app.diagrams.net/)、[Mermaid](https://mermaid.js.org/)。

## AI 编程工具怎么用

GitHub Copilot、Cursor、Claude Code / Gemini CLI 这些工具确实好用，但学习阶段记住两条边界：

1. 拿它当随时在线的答疑助手：解释报错、对比两种实现思路、给旧代码补单元测试、检查明显疏漏；
2. 别把思考全外包出去：刚学的新概念先自己手敲一遍再让 AI 点评；写进自己项目的代码，至少要保证自己看得懂、改得动、面试被问到能讲明白。

## 在校学生免费福利

- **[GitHub Student Developer Pack](https://education.github.com/pack)**：通过学生认证后，能领到 GitHub Pro、Copilot、JetBrains 教育授权、免费域名和部分云服务额度；
- **国内云厂商高校计划**：阿里云、腾讯云、华为云长期有针对大学生的低价或试用服务器，拿来搭博客、练 [Linux](/core-skills/linux) 和 [Docker](/core-skills/docker) 很划算。

> 顺带提醒一句：别陷入“花一整周折腾终端配色和编辑器插件，正经代码一行没写”的怪圈。工具顺手够用就行。
