# Git & GitHub

Git 是目前软件世界绝对垄断的分布式版本控制系统，GitHub 则是全球最大的开源社区与协作平台。不管你选哪个开发方向，**只要开始写代码超过三天，Git 就是第一顺位必须掌握的通用核心技能**——再也不要保存 `最终版_v2_真的最终版_改完不改了.zip` 了。

## 学习路线

<RoadmapView id="git-github" />

## 先建立正确的心智模型

很多新手觉得 Git 命令难记，是因为只死背命令，没搞懂它的“三个区域”：

1. **工作区（Working Directory）**：你硬盘里正在编辑的文件；
2. **暂存区（Staging Area / Index）**：准备打包进下一次提交的变更清单（`git add`）；
3. **本地仓库（Local Repository）**：永久记录下来的历史快照链（`git commit`），再通过 `git push` 同步到 GitHub 远程仓库。

## 高频命令速查（覆盖 95% 日常场景）

```bash
# 初始化与首次提交
git init
git status
git add <file>            # 或 git add -p 逐块精确暂存
git commit -m "feat: add user login"

# 分支开发（现代 Git 推荐用 switch / restore 替代容易混淆的 checkout）
git switch -c feat/search # 创建并切到新分支
git switch main           # 切回主分支
git merge feat/search     # 合并分支

# 同步远程与整理进度
git pull --rebase         # 拉取远程并保持线性提交历史
git push -u origin feat/search
git stash / git stash pop # 临时把未写完的改动收起来

# 查看历史与精准排错
git log --oneline --graph --all
git diff
```

## 救火三件套（写炸了千万别删库重来！）

- **`git restore <file>`**：丢弃工作区误改；
- **`git revert <commit>`**：为已推送到公共分支的错误提交生成一个“反向抵消提交”（**安全不改写公共历史**）；
- **`git reflog`**：你的终极后悔药！哪怕手滑执行了 `git reset --hard`，只要之前 commit 过，90 天内几乎都能通过 `reflog` 找回历史指针。

## GitHub 团队协作与开源姿势

1. **配置 SSH 密钥**：一次配置永久免密推送，告别每次输 Token；
2. **永远不要把敏感信息提交到仓库**：提前写好 `.gitignore`，严禁提交 `.env` 密钥、数据库密码和 `node_modules`；
3. **规范的 Pull Request（PR）流程**：`Fork / 新建特性分支 → 小步清晰提交 → 提 PR 说明“改了什么 & 怎么验证的” → Code Review 修改 → 合并删除旧分支`；
4. **善用 GitHub Actions**：给你的仓库加上自动测试、代码检查和自动构建部署，这会让你的 GitHub 主页瞬间专业很多。

<LumNote>

提交信息（Commit Message）是写给三个月后的自己和队友看的。尽量遵循简单的 **Conventional Commits** 约定（如 `feat:`、`fix:`、`docs:`、`refactor:`），别再写满屏的 `update`、`fix bug`、`111` 啦。

</LumNote>

## 实践任务

1. 通关可视化交互通关游戏 **[Learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)**，亲眼看清 `branch`、`merge`、`rebase` 和 `HEAD` 指针怎么移动；
2. 把自己的课程作业或个人项目托管到 GitHub，写一份带截图和运行说明的 `README.md`，并尝试给 `ZZULI.dev` 或任意开源项目提交你的第一个真实 Pull Request！

## 精选资源

- [Learn Git Branching 中文互动沙盒](https://learngitbranching.js.org/?locale=zh_CN) — 强烈推荐，半天彻底通透分支与变基
- [Pro Git 官方免费中文书](https://git-scm.com/book/zh/v2) — 全面权威的免费电子书
- [Oh Shit, Git!?!（中文救火指南）](https://ohshitgit.com/zh) — 各种 Git 闯祸后的速查抢救方案
