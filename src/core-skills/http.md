# HTTP

网页加载、App 调接口、微服务通信，甚至调大模型 API，底层走的大多是 HTTP。把 HTTP 报文、缓存、HTTPS 和浏览器跨域搞清楚，平时前后端联调能少扯一大半皮。

## 学习路线

<RoadmapView id="http" />

## 沿着一次请求把概念串起来

在浏览器输入 `https://learn.zzuli.dev` 回车，背后大概发生这些事：
`DNS 解析域名 → TCP 三次握手 → TLS 加密握手 → 发 HTTP 请求报文 → 服务端返回响应报文 → 浏览器解析渲染`。

顺着这条线，重点掌握四块内容：

**1. 方法与状态码**
- `GET` 查、`POST` 建、`PUT` 全量改、`PATCH` 局部改、`DELETE` 删，注意哪些方法要求幂等（重复发多次结果一致）；
- 记清常用状态码：`200 / 201 / 204`（成功）、`301 / 302 / 304`（重定向与命中协商缓存）、`400`（参数错）、`401`（没登录）、`403`（登录了但没权限）、`404`（找不到）、`429`（被限流）、`500 / 502 / 503 / 504`（服务端与网关异常）。

**2. 缓存与协议版本**
- 静态资源提速最省钱的手段就是 HTTP 缓存：搞懂强缓存（`Cache-Control: max-age=...`）和协商缓存（`ETag` / `If-None-Match` 返回 `304`）；
- 了解 HTTP/1.1 长连接、HTTP/2 的二进制分帧和多路复用，以及 HTTP/3 换用 QUIC（UDP）解决弱网重连和队头阻塞的原因。

**3. HTTPS、认证与跨域（CORS）**
- HTTPS 是在 HTTP 下加了 TLS：用证书链防中间人、非对称加密协商会话密钥、对称加密传正文；
- 分清 `Cookie`（注意加上 `HttpOnly`、`Secure`、`SameSite` 属性）和 `Authorization: Bearer <token>`；
- 遇到浏览器的 CORS 报错别急着乱改前端：这是浏览器的同源策略（协议 + 域名 + 端口），复杂请求会先发一个 `OPTIONS` 预检请求，必须在**服务端**返回正确的 `Access-Control-Allow-*` 响应头。

**4. 流式推送与实时连接**
做 AI 对话打字机效果这种单向推送，用基于普通 HTTP 的 **SSE（Server-Sent Events）** 就很轻巧；需要双向高频收发（聊天室、联机、协作编辑）再用 **WebSocket**。

## 排错时直接看报文

联调出问题时别靠猜，打开浏览器 **DevTools → Network**，或者直接在终端敲 `curl -v` 看完整的请求头、请求体、状态码和响应头，10 秒钟就能分清问题出在前端传参、网关配置还是后端逻辑。

```bash
curl -i https://learn.zzuli.dev
curl -X POST -H "Content-Type: application/json" -d '{"hello":"world"}' https://httpbin.org/post
```

## 参考资料

- [MDN HTTP 中文文档](https://developer.mozilla.org/zh-CN/docs/Web/HTTP)
- [httpbin.org](https://httpbin.org/)：专门拿来测试各种请求方法、状态码和 Header 的在线服务
- 入门书可以看 [书籍推荐](/resources/books) 里的《图解 HTTP》
