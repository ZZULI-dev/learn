# C++

C++ 是一门非常庞大但也非常快的系统语言，常用来写数据库、浏览器内核、编译器、音视频引擎、机器人/自动驾驶系统和大型游戏（Unreal）。

学 C++ 最关键的心态是：**把现代 C++（C++17 / C++20）当成一门新语言来学，不要去写满屏裸 `new`/`delete` 的古早“带类的 C”。** 也不用妄想把 C++ 标准的每个犄角旮旯都背下来，先掌握清晰安全的现代子集，就已经能写出很扎实的代码。

## 学习路线

<RoadmapView id="cpp" />

## 现代 C++ 抓这几条主线

**RAII 与值语义**
先吃透引用、`const` 正确性和对象生命周期。**RAII** 是 C++ 最核心的习惯：把内存、文件句柄和锁交给对象的构造与析构管理，作用域结束自动释放，就算中途抛异常也不会漏。接着理解移动语义（`std::move` 与右值引用），避免大对象无意义的深拷贝。

**智能指针与 STL**
能用值对象和标准容器就直接用；确实要在堆上管理动态对象时，优先用 `std::unique_ptr`，真的需要共享所有权再用 `std::shared_ptr`（配合 `weak_ptr` 防循环引用），日常几乎不需要手写裸 `new`/`delete`。容器重点熟悉 `vector`、`string_view`、`array`、`unordered_map` 和 `map`，再配合 `<algorithm>`、Lambda 和 C++20 Ranges，少手写容易越界的裸循环。

**模板、错误处理与并发**
模板掌握常用函数/类模板、C++20 Concepts（让报错好读很多）和 `constexpr` 就够了，别沉迷晦涩的模板元编程。错误处理按场景选异常、`std::optional` 或 C++23 `std::expected`。并发看 `std::thread`/`jthread`、`std::scoped_lock`、条件变量和原子操作，顺带建立 CPU 缓存局部性的性能意识。

**工程工具链**
用 Target-based 的现代 CMake 管理构建，依赖用 `vcpkg` 或 `Conan`，测试用 GoogleTest / Catch2，日常开 `-Wall -Wextra`、Clang-Tidy 和 AddressSanitizer/ThreadSanitizer，调优永远先拿 `perf` 测出热点再动手。

## 练手方向

- 用现代 C++17/20 写一个线程安全的 LRU 缓存、简易 JSON 解析器或线程池任务调度器，配上 CMake 和 GoogleTest；
- 基于 `epoll`（或 `Boost.Asio`）写一个小 HTTP 服务或轻量 KV 存储，做一次压测并拿火焰图看看耗时分布。

## 参考资料

- [LearnCpp.com](https://www.learncpp.com/)：质量很高、按现代 C++ 编写的免费英文教程
- [cppreference 中文站](https://zh.cppreference.com/w/cpp)：查标准库和语法细节的首选词典
- [Compiler Explorer（Godbolt）](https://godbolt.org/)：直接看 C++ 编译出来的汇编，理解优化很直观
- 进阶可看 [书籍推荐](/resources/books) 里的《Effective Modern C++》
