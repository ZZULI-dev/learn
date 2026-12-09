# C

C 语言很老，但操作系统内核、数据库存储引擎、编译器、音视频库和单片机固件至今还在大量用它。学 C 语言不只是多会一门语法，更是把高级语言帮你藏起来的内存、指针、栈帧和编译链接全摊开在桌面上看。

如果目标在 [Embedded](/directions/embedded)、系统软件或二进制安全，C 是主力；就算以后写 Web 或 AI，认真用 C 写过几个小工具，对程序底层运行方式也会清楚很多。

## 学习路线

<RoadmapView id="c" />

## 怎么跨过指针和内存这关

刚学 C 最容易卡在指针和各种莫名其妙的段错误（Segmentation Fault）。靠死记规则很难绕明白，最好的办法是**在纸上画内存格子，再配合调试器亲眼看地址**：

- 分清“指针变量自己的地址”“指针里存的目标地址”和“解引用拿到的值”；搞明白数组传参为什么会退化成指针，C 字符串为什么必须以 `'\0'` 结尾；
- 整数类型优先用 `<stdint.h>` 里的定宽类型（`int32_t`、`uint8_t`、`size_t`），少去赌不同平台 `int`/`long` 占几个字节；
- 分清栈和堆的生命周期：`malloc`/`calloc` 出来的内存谁申请谁明确负责 `free`，严防越界读写、野指针、重复释放和未定义行为（UB）；
- 看懂结构体的内存对齐规则，以及怎么用函数指针实现回调。

## 别再裸跑 `gcc main.c`

把编译器和调试工具用起来，写 C 的体验会好很多。日常编译建议直接带上警告和内存检查：

```bash
gcc -std=c17 -Wall -Wextra -Werror -g -fsanitize=address,undefined main.c -o main
```

- `-Wall -Wextra` 把潜在隐患在编译期标出来；
- `-fsanitize=address,undefined`（ASan / UBSan）能在运行时一旦越界或内存泄漏就直接报到具体行号；
- 再配合 **GDB / LLDB** 打断点看变量和栈帧，别再用老旧的 VC++ 6.0 或 Dev-C++ 折腾自己了。

多文件项目记得规范拆 `.h`（声明接口、加防重包含宏）和 `.c`（实现细节、内部函数加 `static`），用 Makefile 或 CMake 管理构建。学有余力可以在 [Linux](/core-skills/linux) 下接触一点 POSIX 系统调用（`open`/`read`/`write`/`fork`/`pipe`/Socket）。

## 练手方向

- 不引第三方库，用纯 C 手写动态数组、双向链表和哈希表，开着 AddressSanitizer 把单元测试全部跑绿且零内存泄漏；
- 写一个简化版 `my_shell`（支持常见命令、管道和重定向）、迷你内存分配器，或者基于 Socket 的简单静态文件 HTTP 服务器。

## 参考资料

- [Beej's Guide to C Programming](https://beej.us/guide/bgc/)：写得轻松又现代的免费 C 语言教程
- [cppreference C 语言参考](https://zh.cppreference.com/w/c)：查标准库函数和边界语义的首选
- 经典读物：《C 程序设计语言（K&R）》，详见 [书籍推荐](/resources/books)
