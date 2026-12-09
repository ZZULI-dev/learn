# TypeScript

TypeScript 是带静态类型检查的 JavaScript。它不会改变 JS 的运行方式，编译成 JS 后类型会被完全擦掉；它的价值是在你写代码和改需求的时候，提前把拼错字段名、传错参数、漏判 `undefined` 这些低级错误揪出来，同时给编辑器带来靠谱的自动补全和重构提示。

现在新建的前端、全栈和 Node.js 项目基本默认用 TS。学 TS 的目的不是炫技写复杂的类型体操，而是让代码更稳、更好改。

## 学习路线

<RoadmapView id="typescript" />

## 写好 TS 的几个关键点

**别到处写 `any`，也别到处画蛇添足**
TS 的类型推断很聪明，显而易见的局部变量直接交给它推断就行；把精力放在标注清楚函数参数、返回值、数据结构和接口边界上。碰到确实不知道结构的数据，用 `unknown` 代替 `any`——它会逼着你先做判断再用，不至于让类型检查形同虚设。

**开启严格模式，用好类型收窄**
新项目直接在 `tsconfig.json` 里打开 `"strict": true`（核心是 `strictNullChecks`）。配合 `typeof`、`in`、`instanceof` 和可辨识联合（比如 `{ status: 'ok'; data: T } | { status: 'error'; message: string }`），分支里不用强转类型，还能用 `never` 保证 `switch` 没漏情况。

**泛型和常用工具类型**
把泛型理解成“给类型传参数”就行，常见场景比如封装统一接口响应 `ApiResponse<T>`。标准库自带的 `Partial`、`Required`、`Readonly`、`Pick`、`Omit`、`Record`、`ReturnType` 和 `Awaited`，配合 `keyof` 和 `typeof` 已经能覆盖绝大部分业务需求。至于条件类型、`infer` 和模板字面量类型，看懂第三方库的声明文件就够了，业务代码里尽量克制。

**编译期类型替代不了运行时校验**
因为类型在运行时不存在，来自用户表单、URL 参数、本地存储和外部接口的数据依然可能跟你想的不一样。常见做法是在这些入口边界用 **[Zod](https://zod.dev/)** 做运行时校验，再用 `z.infer<typeof schema>` 反推出 TS 类型，只维护一份定义。

## 练手建议

- 挑一个自己之前写的原生 JS 小项目，打开 `strict: true` 改成 TypeScript，亲眼看看编译器会帮你翻出多少隐藏的空值 Bug；
- 用泛型加 Zod 封装一个带错误处理的 `fetch` 请求工具，做到调用接口时自动推导返回类型。

## 参考资料

- [TypeScript 官方手册（Handbook）](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Total TypeScript 免费教程](https://www.totaltypescript.com/tutorials)
- [Type Challenges](https://github.com/type-challenges/type-challenges)：挑 Easy 和少量 Medium 题练泛型手感就够，不用刷完
