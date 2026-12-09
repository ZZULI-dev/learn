# HTML & CSS

HTML 决定网页的**内容结构与语义**，CSS 决定网页的**布局、视觉层级与响应式呈现**。它们看似入门门槛最低，但真正能写出结构清晰、跨设备不崩、排版舒服、代码可维护的 HTML & CSS，远比想象中讲究得多。

> 误区提醒：不要陷入“学了一百个冷门 CSS 属性，却连一个干净的居中卡片和响应式导航栏都要靠 `margin-left: 372px` 硬凑”的误区。**现代 CSS 极其强大，吃透盒模型、Flexbox、Grid 与响应式原则，就能优雅解决绝大多数页面布局。**

## 学习路线

<RoadmapView id="html-css" />

## 分阶段核心掌握点

### 1. 语义化 HTML 与无障碍基础

不要把整个网页写成一万层嵌套的 `<div>` 和 `<span>`：
- 合理使用语义标签：`<header>`、`<nav>`、`<main>`、`<article>`、`<section>`、`<aside>`、`<footer>`，标题严格按 `<h1>` → `<h2>` → `<h3>` 层级递进；
- 交互元素用对标签：**跳转页面用 `<a>`，触发动作优先用 `<button>`**（天然自带键盘焦点、回车触发和屏幕阅读器语义，比 `<div @click>` 省心且规范得多）；
- 掌握表单控件（`<label for>` 绑定、`type` 属性、原生校验属性 `required` / `minlength`）与图片 `alt` 描述。

### 2. 盒模型、层叠优先级与 CSS 变量

- 几乎每个现代项目都会在全局写上 `*, *::before, *::after { box-sizing: border-box; }`，让元素的 `width`/`height` 包含内边距和边框，布局计算立刻直觉化；
- 彻底搞懂选择器优先级权重（行内 > ID > 类/属性/伪类 > 标签），**克制滥用 `!important`**；
- 善用现代单位（`rem`、`em`、`%`、`dvh/svh`、`clamp()` 流式字号）与 **CSS 自定义属性（`--color-primary`）**，轻松实现深浅色主题切换。

### 3. 现代布局双雄：Flexbox 与 CSS Grid

忘掉古老的 `float` 清除浮动布局吧！现代布局只需两把利器：
- **Flexbox（一维布局）**：适合导航栏、按钮组、卡片内部排列以及单行/单列对齐；
- **CSS Grid（二维布局）**：适合整页宏观框架、响应式卡片矩阵（如 `grid-template-columns: repeat(auto-fill, minmax(240px, 1fr))` 一行代码自适应任意屏幕宽度！）；
- 理解 `position`（`relative`、`absolute`、`fixed`、`sticky`）与层叠上下文（`z-index` 为什么有时设了 `9999` 依然被盖住）。

### 4. 响应式、细节动效与工程化方案

- 优先采用移动优先或清晰的断点策略（`@media`），进阶了解按父容器尺寸响应的 **Container Queries（`@container`）**；
- 动效保持克制，优先只对 `transform` 和 `opacity` 做过渡动画（避免触发布局重排），并尊重用户的 `@media (prefers-reduced-motion: reduce)`；
- 样式工程化推荐学习 **[Tailwind CSS](https://tailwindcss.com/)**（原子化开发极快，也是现代组件库和 AI 协作的主流），同时理解 **CSS Modules / Scoped CSS / BEM** 解决样式冲突的思路。

<LumNote>

想快速提升页面审美和布局手感？找 2~3 个你觉得设计极度舒服的优秀官网（比如 Linear、Stripe、Vercel 或苹果产品页），打开 DevTools 一块一块拆解它们的留白、字号对比与网格结构，然后不看源码自己仿写出来。

</LumNote>

## 实践任务

1. **游戏化练熟布局**：通关 [Flexbox Froggy](https://flexboxfroggy.com/#zh-cn) 和 [CSS Grid Garden](https://cssgridgarden.com/#zh-cn)，一小时建立肌肉记忆；
2. **高还原响应式实战**：不依赖任何 UI 组件库，纯手写一个在手机、平板和桌面端都排版精致的个人作品集页面（支持深浅色模式切换与键盘 Tab 导航）。

## 精选资源

- [MDN HTML 与 CSS 学习区](https://developer.mozilla.org/zh-CN/docs/Learn_web_development)
- [web.dev Learn CSS](https://web.dev/learn/css) — Google 团队出品的现代 CSS 精品教程
- [Flexbox Froggy](https://flexboxfroggy.com/#zh-cn) / [CSS Grid Garden](https://cssgridgarden.com/#zh-cn) — 边玩边精通现代布局
- [Josh W. Comeau 的 CSS 互动文章](https://www.joshwcomeau.com/css/) — 把盒模型、Flexbox、层叠上下文讲成艺术品
- 关联阅读：[Frontend ↗](/directions/frontend) · [JavaScript ↗](/languages/javascript)
