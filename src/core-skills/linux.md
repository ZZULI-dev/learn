# Linux

云服务器、Docker 容器、CI 构建机和很多嵌入式板子跑的都是 Linux。习惯在没有图形界面的终端里找文件、看日志、查端口、管进程，是从“本机写作业”过渡到实际工程开发的必经一步。

Windows 同学建议直接装 **WSL2（Ubuntu）**，不用在虚拟机里点桌面；macOS 本身就是类 Unix 环境；有兴趣也可以租一台几十块的学生机亲手部署一次自己的项目。

## 学习路线

<RoadmapView id="linux" />

## 日常高频会用到什么

**目录和文件操作**
先混个脸熟：`/etc` 放配置、`/var/log` 放日志、`/home` 是用户目录、`/tmp` 放临时文件、`/proc` 里是内核和进程运行信息。命令不用死背，记熟常用的再随时查 `--help` 或 `man`：
- 导航和查找：`pwd`、`ls -la`、`mkdir -p`、`cp -r`、`mv`、`rm -rf`（删东西前看两遍路径）；
- 看内容和日志：`less`、`head`、`tail -f`（实时滚日志）、`grep -rn`（或 `rg`）、`find`、`tar`；
- 至少会一点 **Vim** 求生键位：`i` 进入编辑、`Esc` 退回普通模式、`/词` 搜索、`:wq` 保存退出、`:q!` 不保存强退。

**权限、进程和后台服务**
- 搞懂 `rwx` 权限数字（`4` 读、`2` 写、`1` 执行）：普通文件多是 `644`，脚本 `755`，SSH 私钥必须 `600`。日常尽量用普通用户加 `sudo`，别一直拿 `root` 裸奔；
- 用 `ps aux`、`top` / `htop` 看进程，知道 `kill -15`（通知优雅退出）和 `kill -9`（强制结束）的区别；
- 学会写简单的 `systemd` `.service` 文件托管后台程序，用 `systemctl` 启停，用 `journalctl -u <服务名> -f` 追日志。

**网络、磁盘和 SSH**
- 配好 `~/.ssh/config` 别名和公钥免密登录，传文件用 `scp` / `rsync`，访问服务器内网端口用 `ssh -L` 端口转发；
- 排错最常用的几个命令：`ss -tulpn`（谁占了端口）、`curl -i`（测接口）、`dig`（查 DNS）、`df -h`（磁盘剩多少）、`du -sh *`（哪个目录把硬盘塞爆了）、`free -h`（内存占用）；
- 管道 `|`、重定向（`>`、`>>`、`2>&1`）、`PATH` 环境变量和 `crontab` 定时任务，进一步可以接着看 [Bash ↗](/core-skills/bash)。

<LumNote>

服务器程序跑不起来别慌，顺着这四步查通常很快有结果：看日志（`journalctl`/`tail`）→ 看端口和进程（`ss`/`ps`）→ 看硬盘和内存（`df`/`free`）→ 看文件权限（`ls -l`）。

</LumNote>

## 练手任务

- 在 WSL2 或干净的 Ubuntu 服务器上新建普通用户、配好 SSH 密钥登录和 UFW 防火墙（只放行 22/80/443）；
- 用 `systemd` 或 [Docker](/core-skills/docker) 把自己的一个小网站跑起来，再用 `ss`、`curl`、`journalctl` 验证运行状态。

## 参考资料

- [MIT Missing Semester 中文版](https://missing-semester-cn.github.io/)：讲 Shell、Vim、Git 和排错工具，很短但很实用
- [Linux Journey](https://linuxjourney.com/)：结构清晰的英文入门站
- [OverTheWire: Bandit](https://overthewire.org/wargames/bandit/)：闯关解谜式的命令行练习，比枯燥敲命令有趣得多
