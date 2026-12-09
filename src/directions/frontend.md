# Frontend

前端（Front-end），狭义上指 Web 网站的前台，即展示在用户面前的页面与交互；广义上还包括移动端 App、桌面端应用（如 Electron/Tauri）和小程序等。本文档所说的 Frontend 属于广义前端，但一切都从扎实的 Web 基础出发。

> 现实提醒：AI 辅助写 UI 页面越来越快，“只会切图和调用组件库”的初级前端已经严重饱和。现在前端的核心竞争力在于**工程化能力、复杂交互与状态管理、性能优化、跨端视野，以及向全栈 / AI 应用延伸的能力**。

## 学习路线

<RoadmapView id="frontend" />

## 如何使用这条路线

从上到下推进：蓝色主线节点是阶段里程碑，暖黄色分支节点展开该阶段的关键知识点。紫色对号代表推荐路线，橙色对号代表替代选择。点击节点可记录完成状态，进度自动保存在本地浏览器。

## 分阶段学习建议

### 1. Web 基础与三件套

不要跳过基础直接冲框架。先把 [HTML & CSS](/core-skills/html-css)、[JavaScript](/languages/javascript) 和 [HTTP](/core-skills/http) 打扎实：
- **HTML**：搞懂语义化标签、表单校验和基础无障碍（键盘可达、语义角色），而不是满屏 `<div>`；
- **CSS**：现代布局只靠 **Flexbox + CSS Grid** 就能解决 95% 的场景，再补齐响应式与移动端适配；
- **JavaScript**：重点吃透闭包、原型链、事件循环（微任务/宏任务）、`Promise` / `async-await`、DOM 事件委托与 `Fetch` 网络请求。

### 2. 框架选型：Vue 还是 React？

这是新手纠结最多的问题，其实不必焦虑：
- **Vue 3**：中文文档极佳、心智模型直观，国内中小厂和大量业务系统普及率高，非常适合作为第一个框架快速做出完整项目；
- **React**：全球生态最大、大厂与海外岗位占比高，与 Next.js、AI 前端生态结合极紧密。

<LumNote>

先彻底吃透一个框架（连带路由、状态管理、组件抽象和表单处理），做完两个真实项目，再去学另一个通常只需一两周。

</LumNote>

### 3. 工程化、TypeScript 与测试

写完个人 Demo 后，工程化是区分“写作业”和“进团队开发”的关键：
- 尽早切换到 [TypeScript](/languages/typescript)，用类型系统在编译期拦截低级 Bug；
- 理解包管理（`pnpm` / `bun`）、[Vite](https://cn.vite.dev/) 的开发热更新与打包原理、代码规范（ESLint / Biome）；
- 学会用 **Vitest** 写核心逻辑单元测试，用 **Playwright** 验证关键用户流程。

### 4. 性能、全栈延伸与上线交付

- 熟悉浏览器 DevTools 的 Network、Performance 和 Lighthouse，理解 LCP、CLS、INP 等核心性能指标；
- 了解 **Nuxt** 或 **Next.js** 的服务端渲染（SSR）与 SEO 机制；
- 配合 [Git & GitHub](/core-skills/git-github) 和 GitHub Actions / Vercel / Cloudflare Pages，把每个项目真正部署到公网。

## 项目实战阶梯

1. **入门级：响应式个人主页 / 工具页** — 纯 HTML + CSS + 原生 JS，完成一个番茄钟、Markdown 预览器或汇率/课程表小工具，适配手机与桌面端。
2. **进阶级：接入真实 API 的多页应用** — 用 Vue 3 或 React + TypeScript + Tailwind CSS，做带搜索、筛选、分页、深浅色切换与本地持久化的内容站点或看板应用。
3. **简历级：复杂交互或全栈产品** — 例如可视化画布编辑器、实时协作文档、或者对接自己后端 API（含登录鉴权、乐观更新、性能优化与自动化部署）的完整线上应用。

## 精选资源

- [MDN Web Docs](https://developer.mozilla.org/zh-CN/) — 前端最权威的参考手册与教程
- [现代 JavaScript 教程 (javascript.info)](https://zh.javascript.info/) — 兼顾深度与可读性的 JS 必读站
- [Vue.js 官方中文文档](https://cn.vuejs.org/) / [React 官方中文文档](https://zh-hans.react.dev/)
- [web.dev](https://web.dev/) — Google 出品的性能、可访问性与现代 Web 最佳实践

完成前端主线后，推荐继续补齐 [TypeScript](/languages/typescript) 或迈向 [Full Stack](/directions/full-stack) 与 [AI Engineer](/ai-data/ai-engineer)。
