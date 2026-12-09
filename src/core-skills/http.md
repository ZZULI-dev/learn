# HTTP

HTTP（HyperText Transfer Protocol）是整个现代 Web、移动端 App 接口、微服务乃至大模型 API 通信的通用语言。每当你打开一个网页、点击一个按钮或调用一次接口，背后都是一次或多次 HTTP 请求与响应。把 HTTP 彻底搞明白，前后端联调和排查线上网络问题的效率会直接翻倍。

## 学习路线

<RoadmapView id="http" />

## 分阶段核心掌握点

### 1. 一次请求的完整旅程与报文结构

试着在脑海里走完“输入 `https://learn.zzuli.dev` 并回车”的全链路：
`DNS 域名解析 → TCP 三次握手 → TLS 加密握手 → 发送 HTTP 请求报文 → 服务端返回响应报文 → 浏览器渲染页面`。

- 熟悉请求结构：`方法 + 路径 + 协议版本`、`Headers`（如 `Host`、`Content-Type`、`Authorization`、`Cookie`）与可选 `Body`；
- 记住高频**方法语义与幂等性**：`GET`（读取、安全幂等）、`POST`（创建/非幂等）、`PUT`（全量替换、幂等）、`PATCH`（局部更新）、`DELETE`（删除、幂等）；
- 记清**状态码家族**：
  - `2xx` 成功（`200 OK`、`201 Created`、`204 No Content`）；
  - `3xx` 重定向/缓存（`301` 永久重定向、`302` 临时重定向、`304 Not Modified` 命中协商缓存）；
  - `4xx` 客户端错误（`400` 参数错、`401` 未登录认证、`403` 已登录但无权限、`404` 不存在、`429` 触发限流）；
  - `5xx` 服务端错误（`500` 内部异常、`502 Bad Gateway`、`503` 不可用、`504` 网关超时）。

### 2. 缓存机制与协议演进

- **HTTP 缓存是免费的性能加速器**：理解强缓存（`Cache-Control: max-age=...`、`immutable`）与协商缓存（`ETag` / `If-None-Match`、`Last-Modified`）；
- **从 HTTP/1.1 到 HTTP/2 与 HTTP/3**：了解长连接（Keep-Alive）、HTTP/2 的二进制分帧、多路复用与头部压缩，以及 HTTP/3 基于 QUIC（UDP）解决 TCP 队头阻塞与弱网重连问题。

### 3. HTTPS、认证与浏览器安全模型

- **HTTPS = HTTP + TLS**：理解为什么需要 CA 证书链（防中间人攻击）、非对称加密协商会话密钥 + 对称加密传输数据；
- **状态与认证**：分清 `Cookie`（注意 `HttpOnly` 防 XSS 窃取、`Secure`、`SameSite` 防 CSRF）与 `Authorization: Bearer <token>`；
- **彻底告别“玄学跨域报错”**：理解浏览器同源策略（协议 + 域名 + 端口）以及 **CORS** 机制（简单请求 vs `OPTIONS` 预检请求，`Access-Control-Allow-Origin` 必须由**服务端**正确配置）。

### 4. 流式响应与实时通信

- 现代 AI 对话打字机效果背后几乎都是 **SSE（Server-Sent Events）**——基于普通 HTTP 的单向流式推送（`Content-Type: text/event-stream`），简单轻量；
- 需要高频双向通信（聊天室、协作白板、联机游戏）则使用 **WebSocket**。

<LumNote>

前后端联调扯皮时，别凭感觉猜！打开浏览器 **DevTools → Network 面板**，或者直接用 `curl -v` 抓一眼完整的请求头、请求体、状态码和响应头，问题是谁的 10 秒钟就有定论。

</LumNote>

## 实践任务

1. 用终端命令 `curl -i https://learn.zzuli.dev` 和 `curl -X POST -H "Content-Type: application/json" -d '{"hello":"world"}' https://httpbin.org/post` 亲眼观察完整 HTTP 报文与响应头；
2. 亲手复现一次前端跨域（CORS）报错，在自己的后端服务中配置正确的 CORS 响应头将其解决，并观察浏览器 `OPTIONS` 预检请求。

## 精选资源

- [MDN HTTP 指南（中文）](https://developer.mozilla.org/zh-CN/docs/Web/HTTP) — 结构最清晰、最权威的免费 HTTP 百科
- [httpbin.org](https://httpbin.org/) — 专门用来测试各种 HTTP 方法、状态码、Header 和重定向的在线靶场
- [《图解 HTTP》](/resources/books) — 通俗易懂的入门好书
