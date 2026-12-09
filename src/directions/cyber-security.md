# Cyber Security

网络安全（Cyber Security）研究的是如何在真实对抗环境下发现漏洞、加固系统、阻断攻击并快速应急响应。它横跨 Web、系统、网络、密码学与逆向工程，是一个永远在攻防演进中迭代的领域。

> 法律与合规红线：**严禁对任何未获得明确书面授权的网站、校园系统、服务器或设备进行扫描、渗透或攻击！** 所有安全练习必须严格限定在本地搭建的靶场、公开授权的 CTF 平台或合法 SRC 众测范围内。守住底线，才能在这个行业走得远。

## 学习路线

<RoadmapView id="cyber-security" />

## 分阶段学习建议

### 1. 先当好“懂开发与系统的人”

安全从来不是空中楼阁，**不懂正常系统怎么建，就不可能真正看懂它哪里会漏**：
- 扎实掌握 [HTTP](/core-skills/http)、TCP/IP、DNS 与 TLS 加密原理；
- 熟练操作 [Linux](/core-skills/linux)（权限、进程、网络、日志）并理解常见 Web 后端与 [SQL](/core-skills/sql) 是怎么写出来的；
- 掌握 [Python](/languages/python) 编写自动化脚本与 PoC，打算走二进制方向则必须精通 [C](/languages/c) 与基础汇编。

### 2. 选定一条主攻细分赛道

网络安全非常庞大，切忌什么都浅尝辄止：
- **Web 安全 / 应用安全（最适合入门与就业）**：系统理解 OWASP Top 10（SQL 注入、XSS、CSRF、SSRF、越权 IDOR、文件上传、反序列化与认证缺陷），熟练使用 **Burp Suite** 分析流量，进阶学习 Java/PHP/Go/Node.js 代码审计；
- **二进制安全 / 逆向 / PWN（极客向、门槛高）**：掌握 x86-64/ARM 汇编、ELF/PE 文件结构、IDA Pro / Ghidra 逆向分析、GDB 调试与栈溢出/堆利用原理；
- **蓝队 / 安全运维 / 应急响应（企业刚需大）**：掌握 Wireshark 流量取证、系统日志审计、入侵痕迹排查、WAF/EDR 规则编写与云安全配置加固。

### 3. 在合法靶场与 CTF 中形成肌肉记忆

只背漏洞定义没有任何用处，必须亲手复现与修复：
- 从 **PortSwigger Web Security Academy** 开始，把每种 Web 漏洞的成因、利用与**修复方案**亲手打通一遍；
- 跟着学校安全社团或线上 CTF 比赛练手，每次解完题或看懂大佬解法后，一定要自己复现并写一份 **Writeup（复盘笔记）**。

<LumNote>

安全面试里，面试官不只问“这个漏洞怎么打”，更看重你能不能说清**底层原理是什么、业务代码该怎么改才能彻底根治**。会攻也会防，才是合格的安全工程师。

</LumNote>

## 实践进阶阶梯

1. **入门级：系统通关官方免费靶场** — 完成 PortSwigger Web Security Academy 的 Apprentice 与 Practitioner 实验，并为每类漏洞整理原理 + 复现 + 修复笔记。
2. **进阶级：CTF 竞赛与经典 CVE 复现** — 用 [Docker](/core-skills/docker) 本地搭建 Vulhub 环境，复现 5~10 个经典历史漏洞，调试到源码级看清触发链路。
3. **简历级：代码审计 / 合法 SRC / 安全工具开发** — 审计开源项目的历史安全补丁并输出高质量分析报告，或在合规 SRC 平台提交有效漏洞，亦或用 Python/Go 写一个解决具体痛点的自动化安全检测小工具。

## 精选资源

- [PortSwigger Web Security Academy](https://portswigger.net/web-security) — 全球公认最棒的免费 Web 安全交互靶场
- [CTF Wiki](https://ctf-wiki.org/) — 中文 CTF 知识体系百科（Web / Reverse / Pwn / Crypto / Misc）
- [pwn.college](https://pwn.college/) — 亚利桑那州立大学出品的系统与二进制安全神级免费平台
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) — 开发者与安全工程师必备的防御速查手册
