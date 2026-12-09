# 路线图维护规范

为了保证全站 26 条互动路线图和配套文档在多人维护下依然清爽一致，修改和新增内容时请尽量遵守下面几条约定。

## 1. 文档怎么写

不强求所有页面套死同一个标题模板，按主题自然展开就行，但尽量包含这几块信息：

- 开头直白说明这个方向或工具干什么用、适合谁，有明显门槛或行业现状也如实写出来；
- 通过全局组件 `<RoadmapView id="<roadmap-id>" />` 嵌入对应互动路线图；
- 紧扣路线图讲清楚先后顺序、常见误区和实用的动手练习；
- 参考资料控制在 3~5 条稳定可访问的一手链接，不堆砌清单。

## 2. 路线图 JSON 规范

所有路线图数据放在 `src/roadmaps/*.json`，统一在 `.vitepress/roadmap-definitions.mjs` 注册，并受 `.vitepress/roadmap-schema.mjs` 与 `scripts/validate-roadmaps.mjs` 检查：

- **体量适中**：单张路线图建议保持在 18~34 个节点（Schema 上限 200），画布太长读起来累；
- **唯一根节点**：必须有且仅有一个 `kind: "root"` 节点，放在顶部居中（`x: 380, y: 48`）；
- **节点类型**：`main`（蓝色主线阶段）、`branch`（浅黄色展开主题）、`note`（纯文本批注，不连线、不计入进度）；
- **节点详情字段**：所有 `main` 和 `branch` 节点都应写简洁的 `summary`；如果站内有对应专题页，补上 `link`（如 `"/core-skills/http"`）；重要节点可附 1~3 条 `resources`；
- **克制使用推荐/替代标记**：`choice: "recommended" | "alternative"` 只标在确实需要二选一或多选一的位置（比如 Vue 与 React），不要给必学基础节点加标记；
- **防重叠与边界**：画布标准宽 `760px`，所有节点必须完整落在 `viewport` 内且包围盒互不重叠。

## 3. 新增一条路线图的步骤

1. 在 `src/roadmaps/<id>.json` 新建符合 Schema 的图谱数据；
2. 在 `.vitepress/roadmap-definitions.mjs` 的 `roadmapDefinitions` 中登记；
3. 在 `src/` 对应目录写 Markdown 页面并引入 `<RoadmapView id="<id>" />`；
4. 在 `.vitepress/config.mts` 的 `sidebar` 与 `.vitepress/theme/Home.vue` 的 `indexGroups` 中补上入口；
5. 运行 `bun run check:roadmaps` 和 `bun run build`，顺手检查桌面端和移动端显示效果。

## 4. 定期巡检项

- [ ] `bun run check:roadmaps` 通过（Schema、必填说明、站内链接、防重叠）；
- [ ] `bun run build` 零报错；
- [ ] 核查常用工具、版本建议和重点外链是否过时或失效。
