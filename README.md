# ZZULI.dev · CS 学习指南

> 一份面向学生的从 0 到 1 计算机学习路线图：明确方向，打好基础，学好开发如此简单。—— *The Gift for beginners*

- **在线阅读**：https://learn.zzuli.dev
- **QQ 交流群**：733107768
- **互动特性**：内置 26 条可勾选进度的互动学习路线图（进度本地持久化）、站内中文全文搜索，以及可视化路线图编辑器（`/roadmap-editor`）。

## 本地运行

推荐使用 [Bun](https://bun.sh/)（也兼容 Node.js）：

```bash
bun install
bun dev
```

## 校验与构建

```bash
# 校验全部 26 份路线图 JSON 的 Schema 与布局碰撞
bun run check:roadmaps

# 构建静态站点
bun run build
```

## 参与贡献

欢迎通过 Issue 或 Pull Request 一起完善文档与路线图！详情请查看站内 [如何参与贡献](https://learn.zzuli.dev/contributing/guide) 与 [路线图维护规范](https://learn.zzuli.dev/contributing/maintenance)。

## 开源协议

- 文档内容采用 [CC BY-SA 4.0](./LICENSE-CONTENT) 开源协议
- 站点与编辑器代码采用 [MIT](./LICENSE) 开源协议
