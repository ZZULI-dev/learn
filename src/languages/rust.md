# Rust

Rust 在不引入垃圾回收（GC）的前提下，靠编译期的所有权和借用检查同时守住了内存安全、并发安全和 C/C++ 级别的运行速度。这几年不少高频开发工具（`ripgrep`、`uv`、`ruff`）、数据库、浏览器组件、WebAssembly 和系统软件都在用 Rust 重写。

说句实在话，Rust 前期曲线确实比 Python、Go 陡不少，头几周经常会跟借用检查器较劲；而且国内纯 Rust 的校招岗位目前远少于 Java、Go 和 C++。所以一般更建议把 Rust 当成**第二门进阶语言**，用来磨系统功底，或者在基础设施、工具链、安全和 Wasm 方向发力。

## 学习路线

<RoadmapView id="rust" />

## 怎么少走弯路

**先把工具链和基础模型摸熟**
装好 `rustup` 就自带 **Cargo**（包管理、编译、测试、文档全包）、`rustfmt` 和 **`clippy`**（非常实用的代码建议工具）。适应 Rust 的几个默认设定：变量默认不可变（要改必须写 `mut`）、用 `enum` + `match` 穷尽处理状态、没有 `null` 和异常——缺失用 `Option<T>`，出错用 `Result<T, E>` 配合 `?` 向上传播。

**过所有权和借用这关**
- 每个值同一时刻只有一个所有者，普通赋值默认是 Move（转移），除非实现了 `Copy`；
- 借用规则记牢一条就行：**同一时间，要么存在多个不可变借用 `&T`，要么只存在唯一一个可变借用 `&mut T`**。悬垂指针和多线程数据竞争基本靠这一条在编译期就被拦掉了；
- 生命周期标注不是帮你延长变量寿命，而是帮编译器验证“返回的引用不会比源数据活得更久”。

<LumNote>

刚开始写 Rust，千万别一上来就执着于“零拷贝、到处写引用和生命周期”。放心用 `.clone()` 和拥有所有权的类型（`String`、`Vec<T>`）先把逻辑跑通，等熟悉编译器脾气后再回头减拷贝，心态会好很多。

</LumNote>

**Trait、智能指针与并发**
用 Trait 和迭代器链写抽象；理解 `Box`（堆分配）、`Rc`/`Arc`（单/多线程引用计数）和 `RefCell`/`Mutex`（内部可变性与锁）分别解决什么问题；并发了解 `Send`/`Sync` 标记，真的需要高并发异步网络 I/O 再切入 **Tokio** 和 **Axum**。日常写项目最常碰到的三个库是 `serde`（序列化）、`clap`（命令行参数）和 `anyhow`/`thiserror`（错误处理）。

## 练手方向

- 先把官方小练习 **[Rustlings](https://github.com/rust-lang/rustlings)** 刷一遍，对着编译器报错修几十道小题目，手感起得很快；
- 用 `clap` + `serde` 写一个本地命令行工具（简化版 `grep`、目录统计或静态站死链检查）；
- 进阶可以试着用 Tokio + Axum 写一个轻量代理/短链服务，或者写个迷你 KV 存储。

## 参考资料

- [Rust 程序设计语言（The Rust Book 中文版）](https://kaisery.github.io/trpl-zh-cn/)：最推荐从头跟着读的官方书
- [Rustlings 官方练习题](https://github.com/rust-lang/rustlings)
- [Rust By Example 官方示例集](https://doc.rust-lang.org/rust-by-example/)
- [Comprehensive Rust（Google）](https://google.github.io/comprehensive-rust/)
