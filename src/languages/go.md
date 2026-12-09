# Go

Go（Golang）由 Google 设计，以**极简的语法、极快的编译速度、原生高并发模型（Goroutine + Channel）以及单文件静态编译部署**闻名，如今已成为云原生基础设施（Docker、Kubernetes、Prometheus）、微服务后端与开发工具的绝对主力语言。

> 现实视角：相比 Java 庞杂的框架和 C++ 陡峭的曲线，Go 的学习成本非常友好——语法只有 25 个关键字，代码风格由 `gofmt` 全局统一。近年大厂云原生与高并发后端岗位对 Go 需求很稳，**非常适合作为后端或 DevOps 方向的主力语言**。

## 学习路线

<RoadmapView id="go" />

## 分阶段学习建议

### 1. 吃透 Go 的简洁语法与底层细节

Go 表面简单，但几个高频机制一定要搞懂底层，否则极易踩坑：
- **Slice（切片）**：本质是“底层数组指针 + 长度 + 容量”的三元组，理解 `append` 扩容和子切片共享底层数组带来的副作用；
- **Map 与 Struct**：`map` 不是并发安全的，遍历顺序刻意随机；理解值接收者与指针接收者的区别；
- **错误处理与 `defer`**：Go 没有 `try/catch` 异常，而是显式返回 `error` 并用 `fmt.Errorf("...: %w", err)` 包装上下文，用 `errors.Is`/`errors.As` 判断；掌握 `defer` 的后进先出清理机制；
- 熟练使用 `go mod init` / `go mod tidy` 管理依赖。

### 2. 隐式接口与组合哲学

Go 没有传统类继承，它推崇**“组合优于继承”**和**“小而精的接口”**：
- 只要一个类型实现了接口的全部方法，就自动满足该接口（隐式实现）；
- 多读标准库里最经典的 `io.Reader`、`io.Writer` 和 `http.Handler` 设计——仅仅一个方法就能把文件、网络、压缩、加密无缝串联起来；
- 适度使用 Go 1.18+ 引入的泛型减少重复容器/工具代码。

### 3. Go 并发模型（核心竞争力）

- **Goroutine**：用户态轻量级协程，理解背后的 **GMP 调度模型**，以及为什么“**千万不要启动一个你不知道它何时会退出的 Goroutine**”（防协程泄漏）；
- **Channel 与 `select`**：遵循 *“不要通过共享内存来通信，而要通过通信来共享内存”*，但也别盲目滥用 Channel——简单计数器或缓存保护用 `sync.Mutex` / `sync/atomic` 更直接清晰；
- **`context.Context`**：贯穿所有服务端代码的核心，用于传递超时、取消信号和请求级元数据。

### 4. 测试、排错与后端实战

- Go 内置一流的工程工具：写表驱动测试（Table-Driven Tests）、跑基准测试 `go test -bench`、**始终在测试时加上 `go test -race` 揪出数据竞争**、学会用 **`pprof`** 分析 CPU 和内存火焰图；
- 服务端开发先写通标准库 `net/http`（Go 1.22+ 路由已非常强大），再结合 **Gin / Echo**、SQL（`sqlc` / `sqlx` / `GORM`）、Redis 与 **gRPC** 构建生产级服务。

<LumNote>

不要把 Java 的复杂分层设计模式生搬硬套到 Go 里。Go 社区崇尚“显式、直白、少魔法、优先用标准库”，代码越平实，团队维护越轻松。

</LumNote>

## 实践练习建议

1. **并发命令行工具**：用 Goroutine + Worker Pool + `context` 写一个并发网站死链检测器、日志分析器或简易文件同步工具，通过 `-race` 竞态检测。
2. **生产级 Go Web / 微服务**：基于 `net/http` 或 Gin + PostgreSQL + Redis + Docker，实现一个带优雅停机（Graceful Shutdown）、结构化日志（`log/slog`）、Prometheus 指标与压测优化的后端服务。

## 精选资源

- [Go 官方互动之旅（A Tour of Go）](https://go.dev/tour/) — 一下午即可跑通全部核心语法
- [Effective Go（官方地道写法指南）](https://go.dev/doc/effective_go)
- [Go by Example](https://gobyexample.com/) — 极其精炼的带注释示例速查站
- [《Go 语言设计与实现》免费在线阅读](https://draveness.me/golang/) — 深入理解 Slice、Map、GMP 调度与 GC 的中文神书
