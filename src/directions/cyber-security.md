# Cyber Security

网络安全关注的是怎么在对抗环境下找出系统漏洞、加固服务、发现入侵并及时处置，涵盖 Web 安全、二进制逆向、蓝队防御与安全运维等多个分支。

> 先说红线：**绝对不要对任何没有书面授权的网站、校园网系统、服务器或设备做扫描和渗透测试。** 所有练习只在本地靶场、CTF 平台或公开授权的合法 SRC 范围内进行。

## 学习路线

<RoadmapView id="cyber-security" />

## 先懂开发和系统，再谈安全

不懂正常系统怎么搭起来的，很难真正看明白漏洞出在哪。起步前先把这几块打牢：

- [HTTP](/core-skills/http)、TCP/IP、DNS 和 TLS 加密的基本流程；
- [Linux](/core-skills/linux) 的权限、进程、服务和日志排查，以及常见 Web 后端和 [SQL](/core-skills/sql) 是怎么写的；
- [Python](/languages/python) 用来写自动化测试和 PoC 脚本；如果打算走二进制方向，还要啃透 [C](/languages/c) 和基础汇编。

## 挑一条细分方向深入

安全领域太宽，一开始别什么都想学全：

- **Web / 应用安全（最适合入门与就业）**：吃透常见漏洞——SQL 注入、XSS、CSRF、SSRF、越权（IDOR）、文件上传、反序列化和认证缺陷。熟练用 Burp Suite 抓包分析，再进阶看常见后端语言的代码审计；
- **二进制安全 / 逆向 / PWN**：偏底层、门槛高，涉及 x86-64/ARM 汇编、ELF/PE 结构、Ghidra/IDA 逆向分析和内存漏洞利用；
- **蓝队防御与安全运维**：企业刚需很稳，日常接触 Wireshark 流量分析、系统日志取证、入侵痕迹排查、安全基线加固和应急响应。

面试时，面试官往往不只问“这个漏洞怎么打”，还会接着问“底层原因是什么、开发代码该怎么改才能彻底修掉”。攻和防都想明白，路才走得宽。

## 怎么练手

- **通刷免费官方靶场**：从 [PortSwigger Web Security Academy](https://portswigger.net/web-security) 起步，把每类漏洞的原理、复现步骤和修复写法记成笔记；
- **参加 CTF 与本地 CVE 复现**：跟着社团或线上比赛练手，也可以用 [Docker](/core-skills/docker) 搭 Vulhub 本地环境，复现几个经典历史漏洞并跟到源码层，写清楚复盘（Writeup）；
- **进阶实战**：水平成熟后可以去合规 SRC 平台提交有效漏洞，或者写一个解决具体痛点的开源检测小工具。

## 参考资料

- [PortSwigger Web Security Academy](https://portswigger.net/web-security)：免费、交互体验很好的 Web 安全靶场
- [CTF Wiki](https://ctf-wiki.org/)：覆盖 Web、Reverse、Pwn、Crypto、Misc 的中文资料库
- [pwn.college](https://pwn.college/)：系统与二进制安全免费练习平台
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)：写代码和修漏洞时非常实用的防御速查表
