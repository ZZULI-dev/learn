# Bash

Bash（Bourne Again Shell）是 Linux 与大多数服务器/CI 环境默认的命令行解释器与脚本语言。当你发现自己反复手动敲同一串构建、备份、日志筛选或部署命令超过三次时，写一段十几行的 Bash 脚本就能把它变成一键自动化工具。

> 适用边界：Bash 最擅长**“粘合”现有命令行工具（处理文件、管道、进程、CI 步骤与服务器运维）**。一旦脚本超过 150 行、涉及复杂数据结构或嵌套 JSON 逻辑，请果断切换到 [Python](/languages/python) 或 [Go](/languages/go)，不要用 Bash 硬扛业务逻辑。

## 学习路线

<RoadmapView id="bash" />

## 分阶段核心掌握点

### 1. 交互式命令行提效

在写脚本之前，先让每天敲终端爽起来：
- 快捷键肌肉记忆：`Ctrl+R` 反向搜索历史命令、`Ctrl+A / E` 跳到行首/行尾、`Ctrl+U / W` 清除整行/前一个词、`Tab` 补全；
- 熟练运用管道 `|`、输出重定向（`>`、`>>`、`2>&1`）、退出状态码 `$?`（`0` 代表成功，非 `0` 代表失败）以及条件链 `&&`（前一条成功才继续）与 `||`（前一条失败才执行）。

### 2. 脚本编写核心与防御性规范

Bash 是门“容错太宽容、反而容易静默酿祸”的语言。**每个严肃的 Bash 脚本开头都应加上这几行护身符**：

```bash
#!/usr/bin/env bash
set -euo pipefail

# -e: 任意命令返回非零退出码立即终止
# -u: 引用未定义变量时立即报错（防止 rm -rf "$EMPTY_VAR/" 酿成惨剧）
# -o pipefail: 管道中任意一环失败则整条管道视为失败
```

日常写脚本牢记三条铁律：
1. **变量永远加双引号**（`"$var"`），否则路径里一旦出现空格就会被拆成多个参数；
2. 条件判断优先使用双中括号 `[[ ... ]]`，命令替换使用 `$(...)` 而非古老的反引号；
3. 善用 `trap 'cleanup' EXIT` 在脚本正常结束或异常中断时自动清理临时文件。

### 3. 文本处理“瑞士军刀”

把命令行工具通过管道串起来，处理几百万行日志只需一两秒：
- **`grep` / `ripgrep (rg)`**：按正则极速搜索文本；
- **`sed`**：流式查找替换与行过滤；
- **`awk`**：按列切分、统计聚合结构化文本（如统计访问日志中 Top 10 IP 或状态码分布）；
- **`jq`**：现代接口与配置文件里必不可少的 JSON 命令行处理器；
- **`xargs`**：把前一步输出的列表安全地批量传给下一个命令执行。

### 4. 静态检查与调试

- **必装神器 [ShellCheck](https://www.shellcheck.net/)**（VS Code 也有同名插件）：它能精准指出 99% 的 Bash 引号陷阱、兼容性隐患与低级 Bug；
- 脚本行为不符合预期时，运行 `bash -x script.sh` 打印每一步展开后的真实执行命令，排错立竿见影。

<LumNote>

写删除或覆盖类脚本前，先把 `rm` / `mv` 前面临时加一个 `echo` 跑一遍干运行（Dry Run），亲眼确认展开后的每一条目标路径无误，再去掉 `echo` 真正执行！

</LumNote>

## 实践任务

1. 写一个健壮的备份脚本 `backup.sh`（使用 `set -euo pipefail`、通过 ShellCheck 零警告）：接收源目录和目标目录参数，打包压缩并附带时间戳，自动清理超过 7 天的旧备份；
2. 写一条管道命令（组合 `grep`/`awk`/`sort`/`uniq` 或 `jq`），从一份真实 Web 访问日志或 GitHub API JSON 响应中提取并统计高频数据。

## 精选资源

- [ShellCheck（在线 & CLI 静态检查）](https://www.shellcheck.net/) — 写 Bash 必装
- [Bash Guide for Beginners / Greg's BashGuide](https://mywiki.wooledge.org/BashGuide) — 少走弯路的权威避坑指南
- [explainshell.com](https://explainshell.com/) — 粘贴任何看不懂的复杂 Shell 命令，逐个参数高亮解释给你看
- 关联阅读：[Linux ↗](/core-skills/linux) · [DevOps ↗](/directions/devops)
