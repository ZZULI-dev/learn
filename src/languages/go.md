# Go

Go 的特点很鲜明：语法很少（只有 25 个关键字）、编译飞快、自带轻量级并发（Goroutine + Channel），还能直接编成一个静态二进制文件扔到服务器上跑。云原生生态（Docker、Kubernetes、Prometheus）和很多互联网新后端都在用它。

跟 Java 庞杂的框架和 C++ 陡峭的学习曲线比起来，Go 上手快得多，很适合作为后端或运维开发的主力语言。

## 学习路线

<RoadmapView id="go" />

## 看着简单，但这几块得抠细

**内置类型的底层坑**
- **Slice（切片）**：底层是“数组指针 + 长度 + 容量”，注意 `append` 扩容以及多个子切片共享同一块底层数组时相互修改的坑；
- **Map 与 Struct**：`map` 不是并发安全的，遍历顺序也是随机的；分清方法的值接收者和指针接收者；
- **错误处理与 `defer`**：Go 没有异常捕获，老老实实检查 `if err != nil`，用 `fmt.Errorf("...: %w", err)` 包装上下文，用 `errors.Is`/`errors.As` 判定，用 `defer` 按后进先出做清理。

**小接口与组合**
Go 没有传统继承，推崇结构体组合和隐式接口（方法对上了就自动实现，不需要写 `implements`）。多翻翻标准库里的 `io.Reader`、`io.Writer` 和 `http.Handler`，体会为什么小而精的接口能让模块之间解耦得这么干净。

**并发不是越花哨越好**
- 理解 Goroutine 和背后的 GMP 调度模型，写并发时牢记一点：**启动任何一个 Goroutine 前，先想好它什么时候、通过什么方式退出**，避免协程泄漏；
- Channel 和 `select` 适合传递数据流和任务编排，但保护一个简单的共享计数器或缓存时，直接上 `sync.Mutex` 或 `sync/atomic` 更直白；
- 服务端代码里习惯一路透传 `context.Context`，用来统一控制超时和取消。

**善用自带的工程工具**
Go 原生工具链非常省心：写表驱动测试、跑 `go test -bench`、**平时测试和 CI 都加上 `go test -race` 查数据竞争**，性能有疑问直接拉 **`pprof`** 火焰图。格式交给 `gofmt`，静态检查配 `golangci-lint`。写服务端先用通标准库 `net/http`（1.22+ 路由已经很好用），再按需搭配 Gin/Echo、`sqlx`/`sqlc`/GORM 和 gRPC。

## 练手方向

- 用 Goroutine + Worker Pool + `context` 写一个并发死链检测工具或日志统计 CLI，通过 `-race` 检测；
- 用 `net/http`（或 Gin）+ PostgreSQL + Redis 写一个带优雅停机、`log/slog` 结构化日志和 Docker 镜像的小后端服务。

## 参考资料

- [A Tour of Go](https://go.dev/tour/)：官方互动教程，一下午就能过完基础语法
- [Effective Go](https://go.dev/doc/effective_go) / [Go by Example](https://gobyexample.com/)
- [《Go 语言设计与实现》在线版](https://draveness.me/golang/)：讲 Slice、Map、GMP 和 GC 底层很透彻
