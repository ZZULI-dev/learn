# Rust

Rust 是一门在**不引入垃圾回收（GC）**的前提下，通过编译期所有权与借用检查器同时保证**内存安全、并发安全与 C/C++ 级性能**的现代系统语言。它连续多年蝉联全球最受开发者喜爱的语言，被广泛用于 CLI 工具（如 `ripgrep`、`uv`、`ruff`）、浏览器引擎、数据库、WebAssembly、区块链、嵌入式与 Linux/Windows 内核模块。

> 现实视角：Rust 的前期学习曲线明显比 Python/Go 陡峭——你会在头几周反复“与借用检查器搏斗”。此外，国内纯 Rust 校招岗位数量目前仍远少于 Java/Go/C++，因此**更建议把 Rust 作为第二门进阶语言来打磨系统工程功底，或在基础设施、工具链、安全、WebAssembly 等方向重点发力**。

## 学习路线

<RoadmapView id="rust" />

## 分阶段学习建议

### 1. 享受一流的工具链与基础语法

- 安装 `rustup` 后即自带全套现代工具：**Cargo**（构建、包管理、测试、文档一站式）、`rustfmt`（格式化）和 **`clippy`**（极聪明的静态代码建议）；
- 熟悉 Rust 的核心默认值：变量默认不可变（需 `mut` 显式可变）、强大的代数数据类型（`enum` + `match` 模式匹配）、没有 `null`——用 `Option<T>` 表达可能缺失，用 `Result<T, E>` + `?` 操作符优雅传播错误。

### 2. 跨过“所有权与借用”这道分水岭

这是 Rust 最独特也最精华的部分，一旦想通，所有报错都会变成帮你挡枪的护盾：
- **所有权（Ownership）**：每个值同一时刻只有一个所有者；赋值默认是 Move（转移），除非类型实现了 `Copy`；
- **借用规则（Borrowing）**：同一时刻要么存在**多个不可变引用 `&T`**，要么只存在**一个可变引用 `&mut T`**——单凭这条规则，Rust 就在编译期同时消灭了悬垂指针和数据竞争；
- **生命周期（Lifetimes）**：它不是让你手动延长变量的寿命，而是向编译器证明“返回的引用不会比它借用的原始数据活得更久”。

### 3. Trait、迭代器和智能指针

- Rust 用 **Trait**（类似接口/类型类）+ 组合实现优雅的抽象，配合零成本迭代器链式写法既高表达力又不牺牲性能；
- 理解核心智能指针的适用场景：`Box<T>`（堆分配）、`Rc<T>` / `Arc<T>`（单线程/跨线程引用计数）、`RefCell<T>` / `Mutex<T>`（内部可变性与锁）。

### 4. 并发、异步与工程生态

- 理解 `Send` 与 `Sync` 两个标记 Trait 如何把线程安全写进类型系统；
- 需要高并发网络 I/O 时再切入 `async/await` 与 **Tokio** 运行时（如 **Axum** Web 框架）；
- 日常开发必会三大黄金 Crate：**`serde`**（序列化）、**`clap`**（命令行解析）、**`anyhow` / `thiserror`**（应用与库的错误处理）。

<LumNote>

初学 Rust 别跟编译器较劲去追求“零拷贝极致优化”。先放心用 `.clone()` 和拥有所有权的类型（如 `String`、`Vec<T>`）把逻辑跑通，等熟悉借用检查器脾气后再回头消除多余拷贝，挫败感会降低 80%！

</LumNote>

## 实践练习建议

1. **上手练习**：完成官方交互习题集 **[Rustlings](https://github.com/rust-lang/rustlings)**，用几十道小修补题建立肌肉记忆。
2. **命令行工具**：用 `clap` + `serde` 写一个比脚本快十倍的本地工具（如简化版 `grep`、目录统计器或静态站链接检查器）。
3. **进阶系统或服务项目**：用 `Tokio` + `Axum` 写一个高性能代理/短链服务，或者用 Rust 实现一个迷你数据库存储引擎 / Chip-8 模拟器。

## 精选资源

- [Rust 程序设计语言（The Rust Book 中文版）](https://kaisery.github.io/trpl-zh-cn/) — 最权威、循序渐进的官方圣经
- [Rustlings 官方练习题](https://github.com/rust-lang/rustlings)
- [Rust 语言圣经（Course.rs）](https://course.rs/) — 极其详尽友好的中文社区教程
- [Comprehensive Rust（Google 出品）](https://google.github.io/comprehensive-rust/) — 几天速览 Rust 核心与工程实践的精品课程
