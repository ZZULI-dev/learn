# JavaScript

JavaScript（简称 JS）是浏览器原生支持的唯一通用脚本语言，如今也通过 Node.js、Bun 和 Deno 深入服务端、命令行工具、桌面端与跨端开发。只要你的目标沾到 Web，JavaScript 就是绕不开的基本功。

> 学习建议：JavaScript 历史包袱不轻，市面上充斥着过时的 ES5 写法（比如满篇 `var`、回调地狱）。**请直接按现代 ES6+ 规范学习，在彻底理解 JS 核心机制后，尽早过渡到 [TypeScript](/languages/typescript)**。

## 学习路线

<RoadmapView id="javascript" />

## 分阶段学习建议

### 1. 语言基础与常见“反直觉”点

- 彻底抛弃 `var`，默认使用 `const`，仅在确实需要重新赋值时用 `let`；
- 永远使用严格相等 `===` / `!==`，避免 `==` 隐式类型转换带来的莫名 Bug；
- 熟练掌握解构赋值、展开运算符、模板字符串以及数组高阶方法（`map`、`filter`、`reduce`、`find`、`some`）。

### 2. 吃透三大核心运行机制（面试 & 排错核心）

绝大多数前端疑难 Bug 和面试题，根源都在这三块：
- **作用域与闭包（Closure）**：函数记住了它定义时所处的词法环境——理解这一点就能看懂防抖/节流、私有状态和 React Hooks；
- **`this` 与原型链（Prototype）**：分清普通函数调用、方法调用、箭头函数（词法绑定 `this`）与 `call/apply/bind`；
- **事件循环（Event Loop）与异步编程**：理解调用栈、微任务队列（`Promise.then`）与宏任务队列（`setTimeout`）的执行顺序，熟练用 `async/await` + `try/catch` 写清晰可读的异步代码，并用 `Promise.all` 处理并发请求。

### 3. 浏览器 DOM 与 Web API

- 熟练使用 `querySelector`、事件监听与**事件委托（Event Delegation）**，理解冒泡与捕获；
- 用原生 `fetch` 配合 `AbortController`（取消请求）和 [HTTP](/core-skills/http) 状态码检查处理网络请求（注意：`fetch` 遇到 404/500 不会自动 reject，需要手动检查 `response.ok`！）；
- 善用浏览器 DevTools 设置条件断点、查看调用栈和 Network 面板，别只靠满屏 `console.log` 盲猜。

### 4. 模块化与现代运行时

- 统一使用 **ES Modules**（`import` / `export`），了解它与老旧 CommonJS（`require`）的区别；
- 熟悉 Node.js 或 **Bun** 运行时，包管理优先使用 `pnpm` 或 `bun`；
- 学会使用 **ESLint / Biome** 规范代码风格，用 **Vitest** 写单元测试。

<LumNote>

不要在还没搞懂 `Promise`、事件循环和模块化之前，就去背各种偏门面试题（比如 `[] == ![]` 等于什么）。把精力花在写出清晰、可维护的现代 JS 上更划算。

</LumNote>

## 实践练习建议

1. **纯原生 JS 交互应用**：不引入任何框架，用原生 JS + `fetch` + `localStorage` 实现一个支持搜索、防抖、收藏和离线缓存的天气 / GitHub 仓库查询工具。
2. **手写核心工具函数**：自己实现一遍 `debounce`（防抖）、`throttle`（节流）、深拷贝与简化版 `Promise.all`，并用 Vitest 写测试用例验证。

## 精选资源

- [现代 JavaScript 教程（javascript.info 中文版）](https://zh.javascript.info/) — 目前最好的免费 JS 系统教程
- [MDN JavaScript 指南](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide)
- [《你不知道的 JavaScript》](/resources/books) — 深入理解作用域、闭包与异步原理的经典
- 下一步推荐：[TypeScript ↗](/languages/typescript) · [Frontend ↗](/directions/frontend)
