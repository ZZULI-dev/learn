# TypeScript

TypeScript（简称 TS）是 JavaScript 的静态类型超集。它不会改变 JS 的运行时行为，而是在你写代码和编译阶段提前揪出“拼错字段名、传错参数、漏判 `undefined`”等大量低级错误，同时赋予编辑器极致的自动补全与安全重构能力。

> 行业共识：如今新建的严肃前端、全栈和 Node.js 项目几乎默认选择 TypeScript。学 TS 不是为了炫耀晦涩的“类型体操”，而是为了**让代码更稳、团队协作成本更低、重构不再提心吊胆**。

## 学习路线

<RoadmapView id="typescript" />

## 分阶段学习建议

### 1. 抛弃 `any`，建立正确的类型直觉

- 充分利用 TypeScript 的**类型推断**——不需要给每个显而易见的局部变量画蛇添足地写标注，重点标清楚**函数参数、返回值、数据结构和接口边界**；
- 理解**结构化类型系统（Duck Typing）**，掌握联合类型（`|`）、交叉类型（`&`）、字面量类型以及 `interface` 与 `type` 的常见使用习惯；
- 面对未知外部数据时，用 **`unknown`** 代替 `any`——`unknown` 会强制你先校验类型再使用，彻底守住类型安全底线。

### 2. 类型收窄（Narrowing）与严格模式

- 在 `tsconfig.json` 中果断开启 `"strict": true`（尤其是 `strictNullChecks`），把 `null` / `undefined` 隐患消灭在开发期；
- 熟练使用 `typeof`、`in`、`instanceof`、可辨识联合（Discriminated Unions，例如 `{ status: 'ok'; data: T } | { status: 'error'; message: string }`）以及 `never` 穷尽检查，写出逻辑严密的分支代码。

### 3. 泛型与内置工具类型

- 学会写泛型函数与泛型接口（如统一的后端响应包装 `ApiResponse<T>`），配合 `extends` 施加合理约束；
- 熟练掌握高频内置工具类型：`Partial`、`Required`、`Readonly`、`Pick`、`Omit`、`Record`、`ReturnType` 与 `Awaited`，配合 `keyof` 和 `typeof` 避免重复手写相似类型。

### 4. 编译期类型 + 运行时校验

一个新手极易踩的坑是以为“用了 TS 就绝对安全”——**TypeScript 的类型在编译成 JS 后会被完全擦除**！
- 来自用户输入、URL 参数、第三方 API 或本地存储的数据，在运行时依然可能不符合预期；
- 工程最佳实践是结合 **[Zod](https://zod.dev/)**（或 Valibot）在系统边界做运行时校验，并直接通过 `z.infer<typeof schema>` 自动推导静态类型，做到一份定义、双重保障。

<LumNote>

克制住沉迷“高难度类型体操”的冲动！在真实项目里，如果一段类型定义复杂到同事要看五分钟才能懂，通常说明数据结构设计该简化了。

</LumNote>

## 实践练习建议

1. **老项目平滑改造**：把自己之前写的一个原生 JS 小项目或练习题迁移到 TypeScript（开启 `strict: true`），亲身体验编译器帮你翻出多少隐藏 Bug。
2. **类型安全的 API 客户端**：用 TypeScript 泛型 + Zod 封装一个支持自动推断返回类型、统一错误处理的 `fetch` 请求库。

## 精选资源

- [TypeScript 官方手册（Handbook）](https://www.typescriptlang.org/docs/handbook/intro.html) — 最好的第一手学习资料
- [Total TypeScript（Matt Pocock 免费入门教程）](https://www.totaltypescript.com/tutorials) — 极度贴近现代工程实战
- [Type Challenges（选做 Easy/Medium 即可）](https://github.com/type-challenges/type-challenges) — 巩固泛型与条件类型的绝佳题库
- 前置关联：[JavaScript ↗](/languages/javascript) · [Frontend ↗](/directions/frontend)
