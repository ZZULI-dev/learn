# Linux

绝大多数云服务器、容器（Docker）、CI/CD 构建环境、超算集群以及大量嵌入式设备都运行在 Linux 上。学会在无图形界面的 Linux 终端下自如地看文件、查进程、配网络、排故障，是从“校园写题”迈向“工程开发”的必经门槛。

> 实践建议：不要只在虚拟机里对着桌面点鼠标！Windows 同学强烈推荐直接开启 **WSL2（Ubuntu）**，macOS 同学本身就是类 Unix 终端环境；有条件可以花几十元买一台学生云服务器亲手部署一次自己的网站。

## 学习路线

<RoadmapView id="linux" />

## 分阶段核心掌握点

### 1. 目录结构与日常文件操作

先记住最常见的目录分工：`/etc`（系统配置）、`/var/log`（系统与应用日志）、`/home`（用户目录）、`/tmp`（临时文件）、`/proc`（内核与进程虚拟文件系统）。

高频命令组合（学会配合 `-h`、`--help` 和 `man` 查参数，不必死记）：
- 导航与管理：`pwd`、`ls -la`、`mkdir -p`、`cp -r`、`mv`、`rm -rf`（**高危操作前务必看清路径！**）；
- 查看与检索：`less`、`head`/`tail -f`（实时盯日志）、`grep -rn`（或更快的 `rg`）、`find`、`tar -czvf / -xzvf`；
- 终端编辑器：至少学会 **Vim** 的基本求生与高效操作（`i` 编辑、`Esc` 退出插入、`/关键词` 搜索、`:wq` 保存退出、`:q!` 强制放弃）。

### 2. 权限、用户与进程管理

- **理解 `rwx` 权限位**（`4=读`、`2=写`、`1=执行`）：文件常见 `644`，可执行脚本 `755`，私钥文件严格要求 `600`；掌握 `chmod`、`chown` 与 `sudo` 最小权限原则（**不要平时一直用 `root` 裸奔**）；
- **进程与服务**：用 `ps aux`、`top` / `htop` 查看 CPU 和内存占用，理解 `SIGTERM`（`kill -15`，优雅退出）与 `SIGKILL`（`kill -9`，强制杀死）的区别；
- **systemd 守护进程**：学会写简单的 `.service` 单元文件，用 `systemctl status/start/restart/enable` 管理后台服务，用 `journalctl -u <service> -f` 查看服务日志。

### 3. 网络排查、SSH 与包管理

- **SSH 进阶提效**：配置 `~/.ssh/config` 给服务器起别名 + SSH 公钥免密登录，掌握 `scp` / `rsync` 增量传文件，以及 SSH 端口转发（`ssh -L`）安全访问内网数据库或面板；
- **网络与资源排障**：
  - `ss -tulpn`：秒查哪个进程占用了端口；
  - `curl -i` / `dig` / `ping`：排查接口响应与 DNS 解析；
  - `df -h`（磁盘剩余）、`du -sh *`（谁撑爆了硬盘）、`free -h`（内存与 Swap）。

### 4. 管道、环境变量与定时任务

- 理解标准输入输出重定向（`>`、`>>`、`2>&1`）与管道 `|`，把多个小命令像乐高一样拼起来处理日志；
- 搞懂 `PATH` 环境变量为什么决定“命令能否直接运行”，学会用 `crontab -e` 配置简单定时任务，进阶详见 [Bash ↗](/core-skills/bash)。

<LumNote>

排错时记住 Linux 最朴素的四步体检：**看日志（`journalctl`/`tail`）→ 看端口与进程（`ss`/`ps`）→ 看资源（`df`/`free`/`top`）→ 看权限（`ls -l`）**，80% 的线上“玄学故障”一查就水落石出。

</LumNote>

## 实践任务

1. 在 WSL2 或一台干净的 Ubuntu 服务器上，配置好非 root 用户 + SSH 密钥登录 + UFW 防火墙（只放行 22/80/443）；
2. 用 `systemd` 或 [Docker](/core-skills/docker) 把自己的一个 Web 服务跑起来，并用 `journalctl`、`ss`、`curl` 和 `htop` 完整验证与观察其运行状态。

## 精选资源

- [MIT Missing Semester（计算机教育中缺失的一课 · 中文版）](https://missing-semester-cn.github.io/) — 必看神课！用极少时间讲透 Shell、Vim、Git 与排错工具
- [Linux Journey](https://linuxjourney.com/) — 结构清爽、互动友好的英文免费教程
- [OverTheWire: Bandit](https://overthewire.org/wargames/bandit/) — 用闯关解密游戏的方式练透 Linux 命令行，极其上瘾
