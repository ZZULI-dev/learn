# Frontend

前端（Front-end），狭义上指 Web 网站展示在用户面前的页面和交互；广义上也包括移动端 App、桌面端应用和小程序。这篇路线从 Web 前端切入，因为它是整个前端体系最通用的底子。

> 提前说句实话：AI 写普通页面已经很快了，只会切图、调组件库的初级前端岗位这几年缩得很明显。现在学前端，得往工程化、复杂交互、性能，或者全栈和 AI 应用方向多走一步。

## 学习路线

<RoadmapView id="frontend" />

点任意节点可以看要点、站内专题和参考资料；按住 `Shift` 点击可以直接勾选，进度存在本地浏览器里。

## 先把三件套写扎实

别急着一上来就抄 Vue 或 React 教程。把 [HTML & CSS](/core-skills/html-css)、[JavaScript](/languages/javascript) 和 [HTTP](/core-skills/http) 写明白，后面学框架快得多：

- HTML 重点在语义和表单，跳链接用 `<a>`，触发动作优先用 `<button>`，别满屏套 `<div>`；
- CSS 布局现在主要靠 Flexbox 和 Grid，再配合响应式断点，基本够应付日常开发；
- JavaScript 要搞清楚闭包、原型链、事件循环、`Promise` / `async-await`、事件委托，还有用 DevTools 打断点看网络请求。

## Vue 还是 React

新手最容易在这卡住，其实两个都没错：

- **Vue 3** 中文文档写得很友好，概念直接，国内中小厂和很多后台系统都在用，拿来做第一个完整项目很顺手；
- **React** 社区盘子最大，大厂、海外岗位以及 Next.js / AI 应用生态里的占比高。

挑一个彻底写透（连带路由、状态管理和表单校验），做完两个像样的项目，以后因为工作需要切另一个框架，通常一两周就能上手。

<LumNote>

写前端很容易陷入“一直在换 UI 库、换样式方案，但页面里没有真实数据交互”。早点接一个真实后端接口或公开 API，很多异步、缓存和错误处理问题才会真正浮出来。

</LumNote>

## 工程化与上线

写完几个单页练手后，把这几块补上：

- 尽早用 [TypeScript](/languages/typescript)，把拼错字段名、`undefined` 报错拦在写代码的时候；
- 熟悉 `pnpm` / `bun`、[Vite](https://cn.vite.dev/) 的打包和环境变量配置，代码规范交给 ESLint 或 Biome；
- 给核心工具函数和主流程补一点测试（Vitest / Playwright），用浏览器 Lighthouse 看看首屏加载和布局抖动；
- 顺手了解一下 Nuxt 或 Next.js，用 GitHub Actions 配合 Vercel / Cloudflare Pages 把项目真正挂到公网上。

## 练手建议

不一定要贪大，做完下面两三类就很有收获：

- 纯 HTML + CSS + 原生 JS 写一个小工具（番茄钟、Markdown 预览、课表查询），把手机端和桌面端都调顺；
- 用 Vue 3 或 React + TypeScript 接真实 API，做一个带搜索、筛选、分页和深浅色切换的多页应用；
- 挑一个稍微复杂的交互场景做深一点，比如本地画布编辑器、看板，或者配合自己的后端做个带登录的线上小站。

## 延伸阅读

- [MDN Web Docs](https://developer.mozilla.org/zh-CN/)：查标签、CSS 属性和浏览器 API 的首选文档
- [现代 JavaScript 教程](https://zh.javascript.info/)：把 JS 机制讲得很细，适合通读
- [Vue.js 中文文档](https://cn.vuejs.org/) / [React 中文文档](https://zh-hans.react.dev/)
- [web.dev](https://web.dev/)：性能、无障碍和现代浏览器特性的高质量文章
