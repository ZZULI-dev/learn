# 工具清单

工欲善其事，必先利其器。这份清单只收录**真正高频好用、跨平台友好、对学生几乎免费**的开发工具——不需要一次全装完，用到哪一类再按需挑一个趁手的即可。

## 编辑器与 IDE

- **[VS Code](https://code.visualstudio.com/)**：通用首选，轻量、插件生态无敌，前端、Python、Go、Rust、远程 SSH 联调一站搞定；
- **[JetBrains 全家桶](https://www.jetbrains.com/)**：写 Java（IntelliJ IDEA）、C/C++（CLion）、Go（GoLand）时的极致重型 IDE，**在校生凭高校邮箱 / 学信网验证可免费申请教育授权**；
- **[Neovim](https://neovim.io/)** / **[Zed](https://zed.dev/)**：追求极致键盘流或原生高性能体验时的进阶选择。

## 终端与命令行效率神器

- **终端模拟器**：Windows 强烈推荐 **Windows Terminal + WSL2（Ubuntu）**；macOS 推荐 **Ghostty**、**iTerm2** 或 **Warp**；
- **Shell 美化与补全**：`Zsh` + `Starship` 提示符 + `zsh-autosuggestions`；
- **现代命令行替代品**（装上后幸福感暴涨）：
  - `ripgrep (rg)`：比 `grep` 快一个数量级的全文代码搜索；
  - `fd`：更直觉的 `find` 替代品；
  - `bat`：带语法高亮和 Git 标记的 `cat`；
  - `fzf`：极速模糊查找历史命令与文件；
  - `tldr`：不想啃几百行 `man` 手册时，直接看命令最常用的 5 个示例。

## API 联调、数据库与容器

- **API 调试**：[Bruno](https://www.usebruno.com/)（开源本地优先、可直接进 Git 托管）、[Hoppscotch](https://hoppscotch.io/)（轻量开源）或 Apifox / Postman；
- **数据库客户端**：[DBeaver Community](https://dbeaver.io/)（免费支持几乎所有主流数据库）、[DataGrip](https://www.jetbrains.com/datagrip/)（学生免费）；
- **容器运行时**：Linux 直接原生 Docker Engine；macOS 推荐极轻量的 **[OrbStack](https://orbstack.dev/)**（个人非商业免费，比 Docker Desktop 省内存得多）；Windows 推荐 Docker Desktop + WSL2 后端。

## 笔记、画图与知识输出

- **双链/本地 Markdown 笔记**：[Obsidian](https://obsidian.md/)（纯本地 Markdown 文件，永不担心平台倒闭）或 [Notion](https://www.notion.so/)；
- **架构图与手绘风白板**：[Excalidraw](https://excalidraw.com/)（极简手绘风，写技术博客和面试讲架构神器）、[draw.io](https://app.diagrams.net/)、[Mermaid](https://mermaid.js.org/)（用代码画流程图与时序图）。

## AI 编程工具的正确打开方式

AI 工具（如 GitHub Copilot、Cursor、Claude Code / Gemini CLI 等）已经成为现代开发者的标配，但对学生来说有两条重要原则：
1. **善用 AI 做“随时在线的学长”**：解释陌生报错、对比两种架构取舍、帮旧代码补写单元测试、审查安全隐患；
2. **绝不放弃亲手写与调试的能力**：基础阶段的新概念先自己手敲一遍再让 AI 点评改进；AI 生成的每一行提交代码，都要确认自己**能读懂、能修改、能在面试时讲出原理**。

## 在校学生必领免费福利

- **[GitHub Student Developer Pack](https://education.github.com/pack)**：验证学生身份后可免费领取 GitHub Pro、Copilot、JetBrains 教育授权、免费域名、云主机额度、Namecheap/DigitalOcean/Termius 等几十项开发者福利；
- **国内云厂商高校计划**：阿里云、腾讯云、华为云长期面向在校大学生提供低价或免费试用学生机，拿来部署个人博客、后端服务与练手 [Linux](/core-skills/linux) + [Docker](/core-skills/docker) 极其划算。

<LumNote>

别掉进“折腾工具一整周，正经代码一行没写”的陷阱（俗称折腾配置综合症）。工具只要顺手够用就行，把 90% 的时间留给写代码、做项目和看底层原理！

</LumNote>
