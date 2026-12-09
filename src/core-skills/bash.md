# Bash

Bash 是 Linux 服务器和大多数 CI 环境里默认的命令行解释器。平时发现自己反复手动敲同一串构建、备份、清日志或部署命令超过三次，写成十几行 Bash 脚本就能省不少事。

不过也要知道它的边界：Bash 擅长粘合现成的命令行工具、处理管道和文件；一旦脚本超过一两百行，或者要处理复杂数据结构和嵌套 JSON，别跟自己过不去，直接换 [Python](/languages/python) 或 [Go](/languages/go)。

## 学习路线

<RoadmapView id="bash" />

## 终端提效和脚本习惯

写脚本前，先把日常快捷键用顺：`Ctrl+R` 搜历史命令、`Ctrl+A / E` 跳行首行尾、`Ctrl+U / W` 删整行/前一个词。搞清管道 `|`、重定向（`>`、`>>`、`2>&1`）、退出码 `$?`（`0` 为成功，非 `0` 为失败）以及 `&&` / `||` 链式执行。

Bash 默认容错太宽，变量拼错或中间某一步失败还会继续往下跑，很容易酿成误删事故。正经脚本开头建议固定加上：

```bash
#!/usr/bin/env bash
set -euo pipefail
```

- `-e`：任意命令返回非零就停下；
- `-u`：引用未定义变量直接报错（防止 `rm -rf "$EMPTY_VAR/"` 酿祸）；
- `-o pipefail`：管道里任何一环失败都算失败。

写的时候再记住几条实用习惯：
1. **变量引用尽量永远加双引号**（`"$var"`），防止文件名里有空格被拆成多个参数；
2. 条件判断优先用 `[[ ... ]]`，命令替换用 `$(...)`；
3. 需要建临时文件时用 `mktemp` 配合 `trap 'rm -rf "$tmp"' EXIT`，脚本正常退出或按 `Ctrl+C` 中断都能自动清理干净；
4. 装一个 **[ShellCheck](https://www.shellcheck.net/)**（VS Code 有插件），能帮你挑出绝大多数引号和兼容性坑；排错时跑 `bash -x script.sh` 看每一步实际展开的命令。

## 常用文本处理组合

配合管道处理日志和接口返回非常快：

- `grep` / `ripgrep (rg)`：按正则搜文本；
- `sed`：流式替换和行过滤；
- `awk`：按列切分、筛选和统计（比如统计访问日志里请求最多的前 10 个 IP）；
- `jq`：在命令行过滤和重组 JSON；
- `xargs`：把前一步输出安全地批量喂给下一个命令。

## 练手任务

- 写一个打包备份脚本 `backup.sh`，接收源目录和目标目录参数，生成带日期戳的压缩包并自动清理 7 天前的旧备份，跑通 ShellCheck 零警告（测试删除逻辑前先在 `rm` 前面加 `echo` 预览一遍）；
- 组合 `grep` / `awk` / `sort` / `uniq`（或 `jq`），从一份真实 Web 日志或 GitHub API 响应里统计几项常见数据。

## 参考资料

- [ShellCheck](https://www.shellcheck.net/)：写 Bash 强烈建议配合使用
- [Greg's BashGuide](https://mywiki.wooledge.org/BashGuide)：讲清各种 Bash 常见陷阱的免费文档
- [explainshell.com](https://explainshell.com/)：看不懂别人写的一长串命令时，粘进去能逐个参数拆开解释
