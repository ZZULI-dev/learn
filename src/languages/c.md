# C

C 语言诞生超过半个世纪，依然是操作系统内核、编译器、数据库引擎、音视频编解码与嵌入式硬件的绝对基石。学 C 语言不只是多掌握一门语法，更是**拿掉高级语言的“防护罩”，亲眼看清内存、指针、栈帧与操作系统究竟如何工作**。

> 学习定位：如果你走 [Embedded](/directions/embedded)、系统编程或二进制安全，C 是绝对主力；就算你未来主攻 Web 或 AI，认真用 C 写过几个底层小项目，也会让你对计算机系统的理解高出同龄人一个台阶。

## 学习路线

<RoadmapView id="c" />

## 分阶段学习建议

### 1. 语法与“从源码到可执行文件”的全链路

- 熟练掌握基本数据类型（推荐优先使用 `<stdint.h>` 中的定宽整数如 `int32_t`、`uint8_t`、`size_t`）、位运算、流程控制与函数调用；
- 亲手用命令行走一遍 **预处理 → 编译 → 汇编 → 链接**，彻底搞懂为什么会出现 `undefined reference`（链接错误）以及头文件为什么要加 `#ifndef` / `#pragma once` 防止重复包含。

### 2. 指针与内存管理（C 语言的灵魂）

绝大多数同学被 C 劝退都在这一关，克服它的唯一办法是**画内存图 + 用调试器看地址**：
- 分清指针本身的地址、指针存的地址、解引用后的值；理解数组名在表达式中的退化规则，以及 C 字符串本质是以 `'\0'` 结尾的字符数组；
- 吃透**栈内存（Stack）与堆内存（Heap）**的生命周期差异：谁 `malloc`/`calloc`，谁就明确负责 `free`；警惕野指针、悬垂指针、缓冲区溢出、内存泄漏与未定义行为（UB）；
- 掌握结构体（`struct`）的内存对齐规则、联合体（`union`）以及函数指针（回调机制的基础）。

### 3. 模块化、文件 I/O 与 POSIX 接口

- 学会把代码拆分为 `.h`（对外接口声明）和 `.c`（内部实现，私有函数加 `static`）；
- 熟悉标准库文件读写与缓冲机制，并在 [Linux](/core-skills/linux) 下初步接触 POSIX 系统调用（`open`/`read`/`write`/`fork`/`pipe`/Socket），体会“一切皆文件”。

### 4. 现代编译器警告与排错神器（事半功倍！）

**千万不要裸跑 `gcc main.c`！** 现代编译器与消毒剂（Sanitizer）能帮你瞬间抓住 90% 的内存 Bug：
```bash
gcc -std=c17 -Wall -Wextra -Werror -g -fsanitize=address,undefined main.c -o main
```
- `-Wall -Wextra` 开启严苛警告，养成“零警告编译”习惯；
- `-fsanitize=address,undefined`（ASan / UBSan）在运行时一发生越界、泄漏或未定义行为立刻精准报错到行号；
- 学会使用 **GDB / LLDB** 断点单步查看内存，并用 Makefile / CMake 管理多文件工程。

<LumNote>

别用古老的 VC++ 6.0 或 Dev-C++ 折磨自己了！在 Linux / WSL2 / macOS 终端里配合 VS Code + GCC/Clang + GDB + AddressSanitizer，写 C 语言的体验会好上十倍。

</LumNote>

## 实践练习建议

1. **数据结构手写包**：不依赖任何第三方库，用纯 C 实现动态数组（类似 `vector`）、双向链表和开链法哈希表，确保在 ASan 下零内存泄漏通过全部测试。
2. **命令行或系统小工具**：实现简化版 `my_shell`（支持管道与重定向）、简易内存分配器（mini `malloc`）或基于 Socket 的极简静态文件 HTTP 服务器。

## 精选资源

- [《C 程序设计语言（K&R）》](/resources/books) / 《C Primer Plus》 — 经典入门与精读教材
- [Beej's Guide to C Programming（免费在线）](https://beej.us/guide/bgc/) — 轻松幽默且现代的 C 语言神级免费书
- [cppreference C 语言参考手册](https://zh.cppreference.com/w/c) — 查标准库与语义最权威的工具站
- 进阶关联：[Computer Science ↗](/getting-started/computer-science) · [Embedded ↗](/directions/embedded) · [C++ ↗](/languages/cpp)
