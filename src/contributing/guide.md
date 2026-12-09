# 如何参与贡献

`ZZULI.dev` 是一份由学生与校友共同维护的开源学习指南。路线图来自真实学习者的经验，也需要不断迭代来跟上技术演进——哪怕只修复一个错别字、替换一个失效链接，或者补充一条你踩过的坑，都是非常有价值的贡献！

## 你可以贡献什么

- **改进文档内容**：补充更清晰的前置说明、实战案例、避坑提示，或修正过时技术描述；
- **优化学习路线图**：调整节点顺序、补充分支主题或使用内置路线图编辑器微调布局；
- **维护资源质量**：修复 404 链接，推荐经过你亲身验证的免费优质教程、书籍与工具；
- **改进站点体验**：优化 VitePress 主题样式、无障碍体验、路线图交互或构建脚本。

## 本地开发与预览

本站基于 **VitePress + Vue 3** 构建，推荐使用 [Bun](https://bun.sh/)（也兼容 Node.js / pnpm）：

```bash
# 1. Fork 并克隆仓库
git clone https://github.com/<你的用户名>/learn.git
cd learn

# 2. 安装依赖
bun install

# 3. 启动本地开发服务器
bun dev
```

启动后访问终端提示的本地地址即可实时预览；提交 PR 前请务必运行构建验证无报错：

```bash
bun run build
```

## 使用内置路线图编辑器

如果你想调整某条路线图的节点、连线或布局：

1. 在本地 `bun dev` 环境下，点击页面顶部导航栏的 **「工具 → 路线图编辑器」**（`/roadmap-editor`）；
2. 在左侧下拉选择器中切换要编辑的路线图；
3. 在画布中拖拽节点（自动吸附 16px 网格）、右键新建/删除节点或编辑属性；
4. 点击 **「保存到项目」** 即可直接写回对应的 `src/roadmaps/*.json`（仅本地开发环境可用，且会自动通过 Schema 校验）。

## 提交 Pull Request 流程

1. 先查看 [GitHub Issues](https://github.com/zzuli-dev/learn/issues)，确认没有重复工作；较大改动建议先提 Issue 讨论方向；
2. 从 `main` 切出语义化分支（如 `docs/improve-backend`、`feat/roadmap-ux`）；
3. 提交信息推荐遵循 Conventional Commits（如 `docs(backend): add index tuning tip`、`fix(roadmap): adjust node spacing`）；
4. 运行 `bun run build` 确保静态构建与路线图校验全部通过；
5. 发起 Pull Request，简明说明「改动原因、具体内容与验证方式」。

<LumNote>

第一次参与开源提 PR 有点紧张？完全没关系！如果遇到 Git 冲突或构建报错，欢迎直接在 PR 评论区或 [QQ 交流群](/more) 里喊大家一起看。

</LumNote>

## 写作与内容原则

- **人话优先，克制真诚**：直接讲清楚“学什么、为什么学、容易踩什么坑”，拒绝空洞口号与 AI 流水账堆砌；
- **重判断，轻清单**：优先教读者怎么取舍，而不是把搜索到的 50 个名词全部塞进页面；
- **尊重开源协议**：贡献的文档内容默认按 **CC BY-SA 4.0** 协议共享，站点代码按 **MIT** 协议开源。

进一步了解路线图结构与长期维护标准，请继续阅读 [路线图维护规范 ↗](/contributing/maintenance)。
