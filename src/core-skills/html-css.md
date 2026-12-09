# HTML & CSS

HTML 管网页的结构和语义，CSS 管布局、排版和视觉层次。看着门槛最低，但真要把页面写得在手机和电脑上都不乱、键盘能顺畅操作、改样式不会牵一发动全身，其实挺讲究基本功。

不用去背一百个冷门 CSS 属性，把语义标签、盒模型、Flexbox、Grid 和响应式掌握好，日常页面就已经能写得很干净了。

## 学习路线

<RoadmapView id="html-css" />

## 几个最容易拉开差距的基础

**写有语义的 HTML**
别满屏都是嵌套十层的 `<div>`。页面区域用 `<header>`、`<nav>`、`<main>`、`<article>`、`<section>`、`<footer>`，标题按 `h1` → `h2` → `h3` 排好；跳转页面用 `<a>`，触发动作优先用 `<button>`（自带键盘焦点和回车触发，比拿 `<div>` 绑点击事件省事且规范）；表单输入框配好 `<label>`，图片记得加 `alt` 和尺寸防抖动。

**搞懂盒模型和层叠规则**
全局先写上 `*, *::before, *::after { box-sizing: border-box; }`，元素的宽高计算会直观很多。理清楚选择器优先级权重，少靠 `!important` 硬盖样式。字号和间距善用 `rem`、`%`、`dvh`、`clamp()`，配色用 CSS 变量（`--color-*`），后面做深浅色主题切换会很轻松。

**现代布局靠 Flexbox 和 Grid 就够了**
忘掉老掉牙的 `float` 清除浮动布局：
- **Flexbox** 管一维（导航栏、按钮行、卡片内部对齐、垂直居中）；
- **CSS Grid** 管二维（整页结构、自适应卡片网格，比如 `grid-template-columns: repeat(auto-fill, minmax(240px, 1fr))`）；
- 顺带把 `position`（`relative`/`absolute`/`fixed`/`sticky`）和层叠上下文搞懂，以后就不会纳闷“为什么设了 `z-index: 9999` 还是被挡住”。

**响应式、动效与工程化**
用 `@media` 做不同屏幕断点，组件复用场景了解下容器查询 `@container`。过渡动效尽量克制，优先改 `transform` 和 `opacity`（不触发重排），同时照顾 `@media (prefers-reduced-motion: reduce)`。项目大了之后，可以选 **[Tailwind CSS](https://tailwindcss.com/)**，或者用 CSS Modules / Vue Scoped 避免多人协作样式串味。

## 练手任务

- 花一小时玩通 [Flexbox Froggy](https://flexboxfroggy.com/#zh-cn) 和 [CSS Grid Garden](https://cssgridgarden.com/#zh-cn)，把现代布局练熟；
- 挑一两个你觉得排版很舒服的官网，打开 DevTools 拆解它的留白、字号对比和网格结构，不引入组件库自己手写一版适配手机和桌面端的页面。

## 参考资料

- [MDN HTML 与 CSS 学习区](https://developer.mozilla.org/zh-CN/docs/Learn_web_development)
- [web.dev Learn CSS](https://web.dev/learn/css)
- [Josh W. Comeau 的 CSS 文章](https://www.joshwcomeau.com/css/)：把盒模型、Flexbox、层叠上下文讲得很直观
- 延伸阅读：[Frontend ↗](/directions/frontend) · [JavaScript ↗](/languages/javascript)
