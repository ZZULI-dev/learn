# 如何参与贡献

`ZZULI.dev` 是一份由学生和校友共同维护的开源学习文档。不管是修一个错别字、换掉一个打不开的链接、调整路线图节点，还是补充自己踩过的坑，都非常欢迎提 Issue 或 PR。

## 可以贡献什么

- 改进现有文档的前置说明、代码示例、避坑提示或过时描述；
- 优化互动路线图的节点顺序、分支主题、节点说明或参考资料；
- 修复失效链接，推荐自己真学过、口碑靠谱的免费资料；
- 改进 VitePress 主题样式、路线图交互或校验脚本。

## 本地运行与构建

本站基于 VitePress + Vue 3，推荐使用 [Bun](https://bun.sh/)（也兼容 Node.js）：

```bash
git clone https://github.com/<你的用户名>/learn.git
cd learn

bun install
bun dev
```

改完准备提 PR 之前，先本地跑一遍路线图校验和构建，确保没有报错：

```bash
bun run check:roadmaps
bun run build
```

## 修改路线图

如果想调整某张路线图的节点布局、文案或连线：

1. 本地 `bun dev` 启动后，从顶栏进入 **「工具 → 路线图编辑器」**（`/roadmap-editor`）；
2. 在左侧下拉框切到对应路线图；
3. 拖拽节点（默认吸附 16px 网格）、右键新建/删除节点，或在右侧栏修改节点名称、说明和站内链接；
4. 点击 **「保存到项目」** 即可写回对应的 `src/roadmaps/*.json`（该接口仅在本地开发模式生效，保存前会自动做 Schema 校验）。

## 提 PR 的一般流程

1. 先翻一眼 [GitHub Issues](https://github.com/ZZULI-dev/learn/issues) 避免撞车；大改动建议先开 Issue 聊两句方向；
2. 从 `main` 切新分支，小步清晰提交（推荐 `docs:`、`feat:`、`fix:` 前缀）；
3. 跑通 `bun run check:roadmaps` 和 `bun run build`；
4. 发起 Pull Request，简单写清改了什么、为什么改。

## 写作约定

- **说人话，少套话**：直接写清楚学什么、怎么踩坑、怎么取舍，不要堆 AI 味很重的空洞口号和大段模板废话；
- **克制列资料**：优先给判断方法和少量一手链接，不把页面写成几十条链接的收藏夹；
- **开源协议**：文档内容遵循 **CC BY-SA 4.0**，站点代码遵循 **MIT**。

关于路线图 JSON 的具体约束和新增路线步骤，继续看 [路线图维护规范 ↗](/contributing/maintenance)。
