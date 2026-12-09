# C++

C++ 是一门以**“零成本抽象”和极致运行时性能**著称的多范式系统语言，广泛应用于基础软件（数据库、编译器、浏览器引擎）、高频交易、音视频引擎、自动驾驶、机器人与大型游戏开发（Unreal Engine）。

> 核心原则：**把现代 C++（C++17 / C++20）当成一门新语言来学，彻底告别“C with Classes”的古早写法！** 你不需要手动满屏 `new`/`delete`，也不需要背完 C++ 标准里每一个角落——掌握清晰、安全的现代子集就能写出既快又稳的代码。

## 学习路线

<RoadmapView id="cpp" />

## 分阶段学习建议

### 1. 现代 C++ 核心与 RAII 思想

- 吃透引用（`&`）、`const` 正确性、值语义与对象生命周期；
- **RAII（资源获取即初始化）**是 C++ 最重要的设计哲学：把内存、文件句柄、锁等资源的释放绑定到对象析构函数上，确保无论正常返回还是抛出异常都不会泄漏；
- 理解**移动语义（Move Semantics）**、右值引用（`&&`）、拷贝构造/赋值与“零之法则（Rule of Zero）”。

### 2. 智能指针与 STL 标准库

- 默认优先用值对象和标准容器；需要堆上动态生命周期时，首选 `std::unique_ptr`，确实需要共享所有权再用 `std::shared_ptr`（注意用 `weak_ptr` 打破循环引用），几乎不再手写裸 `new`/`delete`；
- 熟练运用 STL 容器（`vector`、`string` / `string_view`、`array`、`unordered_map`、`map`、`deque`）及底层内存布局差异（为什么 `std::vector` 往往因为 CPU 缓存友好而吊打链表）；
- 善用 `<algorithm>`、Lambda 表达式与 C++20 `std::ranges` 替代易错的手写裸循环。

### 3. 模板、泛型与错误处理

- 掌握函数模板、类模板与变参模板的常见用法，使用 `constexpr` 做编译期计算，了解 C++20 **Concepts** 如何让模板报错信息变得人类可读；
- 根据场景合理选用异常、`std::optional`（可能无值）和 C++23 `std::expected`（带错误信息的返回值）。

### 4. 并发、性能分析与现代工具链

- 掌握 `std::thread` / `std::jthread`、`std::mutex` + `std::scoped_lock`、`std::condition_variable` 与原子操作 `std::atomic`；
- 工程标配：**现代 CMake**（target-based 写法）、包管理（`vcpkg` 或 `Conan`）、测试框架（`GoogleTest` / `Catch2`）、静态检查（`clang-tidy`）以及 AddressSanitizer / ThreadSanitizer 排错。

<LumNote>

学习 C++ 最忌贪大求全去啃晦涩的模板黑魔法。优先追求**清晰、无裸指针、开启 `-Wall -Wextra` 与 Sanitizer 零报错**的现代风格，性能瓶颈永远先用 Profiler（如 `perf`）测量再优化。

</LumNote>

## 实践练习建议

1. **算法与组件实现**：用现代 C++17/20 写一个线程安全的 LRU 缓存、简易 JSON 解析器或基于线程池的异步任务调度器，配齐 GoogleTest 单元测试与 CMake 构建脚本。
2. **高性能网络/存储项目**：基于 `epoll`（或 `Boost.Asio`）实现迷你 HTTP 服务器或轻量级 KV 存储引擎，并做基准压测与火焰图分析。

## 精选资源

- [LearnCpp.com（现代 C++ 免费系统教程）](https://www.learncpp.com/) — 全球公认最友好的免费现代 C++ 入门与进阶站
- [cppreference 中文站](https://zh.cppreference.com/) — 日常查阅标准库与语法细节的终极词典
- [《Effective Modern C++》](/resources/books) — 讲透智能指针、移动语义与类型推导的必读经典
- [Compiler Explorer（Godbolt）](https://godbolt.org/) — 实时查看 C++ 代码编译出的汇编，直观理解“零成本抽象”
