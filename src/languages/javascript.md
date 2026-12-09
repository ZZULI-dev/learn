# JavaScript

JavaScript 是浏览器原生运行的脚本语言，现在也通过 Node.js 和 Bun 覆盖到了服务端、构建工具和桌面端。只要打算写 Web 相关的内容，JS 基本绕不开。

网上的老教程里还有不少过时写法（比如满篇 `var` 和层层回调），学的时候直接按现代 ES6+ 语法来，核心机制摸透之后建议尽早切到 [TypeScript](/languages/typescript)。

## 学习路线

<RoadmapView id="javascript" />

## 重点吃透什么

**先甩掉历史包袱**
默认用 `const`，确实要重新赋值才用 `let`，忘掉 `var`；比较相等一律用 `===` / `!==`，别去记 `==` 那些稀奇古怪的隐式类型转换规则。解构赋值、展开运算符、可选链 `?.`、空值合并 `??` 以及 `map` / `filter` / `reduce` 每天都会写，早点用顺手。

**把三大运行机制搞明白**
前端平时遇到的奇怪 Bug 和面试题，十有八九绕不开这三块：

- **作用域与闭包**：函数能记住自己定义时所处的词法环境，理解了这个就能看懂防抖、节流和模块私有状态；
- **`this` 与原型链**：分清普通函数调用、对象方法调用、箭头函数（继承外层 `this`）以及 `call/apply/bind`；
- **事件循环与异步**：理清调用栈、微任务队列（`Promise.then`）和宏任务队列（`setTimeout`）的执行顺序；日常异步用 `async/await` 搭配 `try/catch`，多路并发用 `Promise.all`。

**浏览器 DOM、网络与调试**
熟悉 `querySelector`、事件冒泡和事件委托；用原生 `fetch` 时记住一个坑——服务端返回 `404` 或 `500` 时 `fetch` 不会自动抛错，需要手动判断 `response.ok`。遇到问题打开浏览器 DevTools 打断点看调用栈和 Network，别只靠满屏 `console.log`。

**模块化与运行时**
统一用 ES Modules（`import` / `export`），包管理推荐 `pnpm` 或 `bun`，代码规范配 ESLint / Biome，单元测试用 Vitest。

## 练手建议

- 不引任何框架，用原生 JS + `fetch` + `localStorage` 写一个带搜索防抖和本地收藏的小工具（比如查天气或查 GitHub 仓库）；
- 自己手写一遍 `debounce`（防抖）、`throttle`（节流）、深拷贝和简化版 `Promise.all`，用 Vitest 跑测试验证边界情况。

## 参考资料

- [现代 JavaScript 教程（javascript.info）](https://zh.javascript.info/)：目前最适合系统通读的免费中文站
- [MDN JavaScript 指南](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide)
- 下一步建议直接看 [TypeScript ↗](/languages/typescript) 或 [Frontend ↗](/directions/frontend)
