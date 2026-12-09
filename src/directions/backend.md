# Backend

后端（Back-end）负责业务规则、数据持久化、接口提供、并发安全以及系统的长期稳定运行。用户点下一次“提交订单”或“发送消息”的背后，鉴权、校验、写库、扣库存、发通知与监控告警全由后端承担。

> 现实视角：后端依然是软件开发领域**岗位基数最大、生命周期最稳定**的方向；但也正因如此，国内校招对后端的要求已经卷到不仅是“会写 CRUD”，还需要理解数据库索引与事务、缓存一致性、并发控制以及基础系统设计。

## 学习路线

<RoadmapView id="backend" />

## 分阶段学习建议

### 1. 打通网络、Linux 与一门主语言

先掌握 [HTTP](/core-skills/http)、[Linux](/core-skills/linux) 和 [Git & GitHub](/core-skills/git-github)，然后选定一门主服务端语言深挖：
- **[Java](/languages/java)**：国内招聘大盘最大，Spring Boot / MyBatis 生态成熟，适合目标国内大厂、银行、国企及中大型互联网公司的同学；
- **[Go](/languages/go)**：语法简洁、天生高并发、云原生与基础设施首选，近年字节、腾讯等大厂和创业团队需求稳定增长；
- **[Python](/languages/python) / Node.js**：开发效率极高，适合结合 [AI Engineer](/ai-data/ai-engineer) 或 [Full Stack](/directions/full-stack) 快速交付业务。

### 2. 把数据库学透（后端最值钱的基本功）

大多数后端性能事故和 Bug 都出在数据层：
- 先熟练掌握 [SQL](/core-skills/sql) 与 **PostgreSQL / MySQL** 的表结构设计（外键、约束、范式与反范式权衡）；
- 深入理解 B+ 树索引、最左前缀原则、`EXPLAIN` 慢查询分析、事务隔离级别与锁机制；
- 学会使用 **Redis** 做缓存、分布式锁与限流，并理解缓存穿透、击穿、雪崩及缓存与数据库一致性问题。

### 3. API 设计、鉴权与安全边界

- 设计语义清晰、错误码统一、带分页和幂等性保护的 RESTful API（进阶了解 gRPC 内部服务通信）；
- 搞懂 Session、JWT、OAuth 2.0 和 RBAC 权限模型，**永远不要明文存密码**（使用 bcrypt / Argon2）；
- 牢记常见安全红线：SQL 注入（参数化查询）、越权访问（IDOR 校验归属权）、CSRF 与敏感数据脱敏。

### 4. 中间件、容器化与可观测性

- 理解消息队列（Kafka / RabbitMQ）在**异步解耦、削峰填谷**中的真实作用，而不是为了写简历硬套；
- 用 [Docker](/core-skills/docker) 编写 `Dockerfile` 与 `docker-compose.yml`，一键拉起应用、数据库与 Redis；
- 养成写结构化日志、关键路径单元测试、健康检查和基础指标监控（Prometheus / OpenTelemetry）的习惯。

<LumNote>

不要一上来就堆叠微服务、K8s、分库分表。把一个单体服务的数据建模、并发安全、异常处理、压测调优和部署监控做扎实，面试官反而会高看你一眼。

</LumNote>

## 项目实战阶梯

1. **入门级：带鉴权的 REST API 服务** — 实现短链服务或校园失物招领后端，包含注册登录、参数校验、OpenAPI 文档和单元测试。
2. **进阶级：有并发与异步场景的业务系统** — 例如活动抢票 / 秒杀库存模块或在线评测（OJ）提交队列，引入 Redis、消息队列、幂等键与压测报告。
3. **简历级：可观测、可部署的完整后端** — 包含清晰的分层架构、Docker Compose 一键部署、GitHub Actions CI、慢查询优化记录以及真实的压测与排障复盘。

## 精选资源

- [DDIA《数据密集型应用系统设计》](/resources/books) — 后端架构与数据系统圣经
- [PostgreSQL 官方文档](https://www.postgresql.org/docs/) / [Redis 官方文档](https://redis.io/docs/latest/)
- [OWASP API Security Top 10](https://owasp.org/API-Security/) — 后端接口安全必查清单
- [System Design Primer](https://github.com/donnemartin/system-design-primer) — 系统设计概念入门仓库
