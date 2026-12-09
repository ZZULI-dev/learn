# Backend

后端负责业务规则、数据存储、对外接口和服务的稳定运行。用户在页面上点一次“提交订单”或“发帖”，后面的参数校验、鉴权、写数据库、扣库存、打日志全都在后端完成。

后端目前依然是开发岗位里需求最稳的一块，但校招门槛也在往上走——只会用框架写增删改查已经不够了，数据库索引与事务、缓存、并发控制和线上排错都得慢慢补齐。

## 学习路线

<RoadmapView id="backend" />

## 语言和数据库怎么选

先补齐 [HTTP](/core-skills/http)、[Linux](/core-skills/linux) 和 [Git & GitHub](/core-skills/git-github)，然后定一门主语言：

- **[Java](/languages/java)**：国内校招岗位最多，Spring Boot 生态成熟，适合冲国内大厂、银行和传统互联网，但同行也最多，面试很看重 JVM、并发和 MySQL 底层；
- **[Go](/languages/go)**：语法少、编译快、写并发顺手，云原生和很多中大型互联网新业务都在用；
- **[Python](/languages/python) / Node.js**：出活快，如果你打算结合 AI 应用或全栈一起做，用 FastAPI 或 TypeScript 后端很方便。

数据库建议先把 [SQL](/core-skills/sql) 和 **PostgreSQL / MySQL** 吃透。业务里大部分慢接口和数据错乱，根因都在表设计、索引和事务里：

- 主键、外键、唯一约束能放数据库就放数据库，别全靠代码 `if` 兜底；
- 学会用 `EXPLAIN` 看慢查询有没有走索引，理解 B+ 树和最左前缀；
- 搞懂事务隔离级别、行锁，再结合 **Redis** 处理热点缓存、限流和防并发超卖。

## 别一上来就堆微服务

不少学生写简历喜欢把 Kafka、Elasticsearch、Kubernetes、分库分表全塞进一个几乎没用户的校园商城里，面试一深问就露馅。

与其硬凑分布式名词，不如把一个单体服务做好：接口设计规范、密码安全哈希存储（bcrypt/Argon2）、查清楚越权和 SQL 注入漏洞、写好关键路径的单元测试、用 [Docker](/core-skills/docker) Compose 一键拉起服务和数据库，再做一次真压测看看瓶颈到底卡在 CPU、连接池还是慢 SQL。

确实遇到了异步耗时任务（发邮件、图片转码）或瞬时峰值，再引入消息队列和缓存策略，你才能讲明白“为什么要加它，以及加了以后带来什么新问题”。

## 可以做什么练手

- **短链服务或校园失物招领 API**：带注册登录、JWT/Session 鉴权、参数校验、统一错误返回、接口文档和单元测试；
- **带并发扣减的活动报名 / 抢券模块**：用数据库乐观锁或 Redis + Lua 防超卖，加上幂等键，用 `wrk` 压测记录优化前后的 QPS 和延迟变化；
- **完整部署上线的后台服务**：配好结构化日志、Docker Compose 和 GitHub Actions，真正跑到一台小云服务器上观察几天。

## 参考资料

- [PostgreSQL 官方文档](https://www.postgresql.org/docs/) / [Redis 官方文档](https://redis.io/docs/latest/)
- [OWASP API Security Top 10](https://owasp.org/API-Security/)：写接口时对照检查常见安全漏洞
- [System Design Primer](https://github.com/donnemartin/system-design-primer)：系统设计入门参考
- 书籍可看 [书籍推荐](/resources/books) 里的《数据密集型应用系统设计》（DDIA）
