# Git & GitHub

不管你选前端、后端、AI 还是嵌入式，只要开始写超过三天的项目，Git 基本都是第一顺位该学的工具——别再靠复制文件夹保存 `最终版_v2_改完不改了.zip` 了。

## 学习路线

<RoadmapView id="git-github" />

## 先记住三个区域

很多人觉得 Git 命令难记，其实是没搞清楚文件平时待在哪三个地方：

1. **工作区**：你硬盘里正在改的代码文件；
2. **暂存区**：挑出来准备打包进下一次提交的改动（`git add`）；
3. **本地仓库**：已经写进历史快照里的提交记录（`git commit`），再通过 `git push` 推到 GitHub 远程仓库。

## 平时 95% 用得上的命令

```bash
# 建库与提交
git init
git status
git add <file>             # 想逐块挑着提交可以用 git add -p
git commit -m "feat: add user login"

# 分支开发（新版 Git 推荐用 switch / restore，比 checkout 不容易混）
git switch -c feat/search  # 开新分支并切过去
git switch main            # 切回主分支
git merge feat/search      # 合并分支

# 同步远程与暂存半成品
git pull --rebase
git push -u origin feat/search
git stash / git stash pop

# 看状态和历史
git log --oneline --graph --all
git diff
```

## 改乱了怎么救

千万别一紧张就把整个目录删了重新 clone：

- **`git restore <file>`**：丢掉工作区里还没暂存的误改；
- **`git revert <commit>`**：给已经推到公共分支的错提交补一个“反向抵消提交”，安全且不改写别人的历史；
- **`git reflog`**：就算手滑执行了 `git reset --hard`，只要之前提交过，通常都能在 `reflog` 里翻出旧指针救回来。

## GitHub 协作习惯

- 趁早配好 **SSH 密钥**，省得每次推代码反复输凭证；
- 建仓库第一天就写好 `.gitignore`，严禁把 `.env` 密钥、密码和 `node_modules` 提交上去；
- 提交信息写给三个月后的自己和队友看，尽量按 `feat:`、`fix:`、`docs:`、`refactor:` 简明写清楚改了什么，别满屏 `update` 和 `111`；
- 多人协作或参与开源走标准 Pull Request 流程：开分支 → 小步提交 → 提 PR 写清楚改了什么、怎么测的 → 按评审修改 → 合并删分支；再顺手配个 GitHub Actions 跑自动检查。

## 练手任务

- 去玩一遍可视化沙盒 **[Learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)**，亲眼看着分支指针怎么动，半天就能把 `merge` 和 `rebase` 搞明白；
- 把自己的课程项目或小工具推到 GitHub，写一份带运行说明的 `README.md`，再试着给 `ZZULI.dev` 或其他开源项目提一次真实 PR。

## 参考资料

- [Learn Git Branching 中文互动沙盒](https://learngitbranching.js.org/?locale=zh_CN)
- [Pro Git 免费中文书](https://git-scm.com/book/zh/v2)
- [Oh Shit, Git!?!（中文救火速查）](https://ohshitgit.com/zh)
