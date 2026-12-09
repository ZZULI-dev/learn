# Java

Java 是企业级后端与国内互联网校招最庞大的主力语言，凭借成熟的 **JVM 生态、Spring Boot 框架体系、极强的向后兼容性与高可维护性**，长期支撑着电商、金融、政务与各类大型业务系统。

> 现实视角：学 Java 的优势是**招聘岗位基数最大、学习资料最全、工程规范成熟**；缺点同样直观——**求职人数最多，校招极其看重 JVM、JUC 并发、MySQL/Redis 底层原理以及扎实的项目深度**。直接从 **JDK 17 / JDK 21（LTS）** 开始学习，不要停留在十年前的旧写法。

## 学习路线

<RoadmapView id="java" />

## 分阶段学习建议

### 1. Java 核心语法与现代特性

- 扎实掌握面向对象（封装、继承、多态、接口与抽象类）、泛型、枚举、注解与异常体系；
- 熟悉现代 Java（JDK 17 / 21）带来的生产力特性：`record` 数据类、`switch` 模式匹配、文本块、`Optional`、`try-with-resources` 以及虚拟线程（Virtual Threads）。

### 2. 集合框架与函数式编程（面试高频）

- 不仅要会用 `ArrayList`、`LinkedList`、`HashMap`、`ConcurrentHashMap`、`PriorityQueue`，更要读懂它们的底层数据结构、扩容机制与线程安全性；
- 熟练运用 **Lambda 表达式与 Stream API** 编写简洁的数据转换管道，并理解 Java I/O、NIO 与 JSON 序列化。

### 3. JVM 与并发编程（Java 后端分水岭）

这一阶段决定你是“只会写增删改查”还是“懂 Java 底层”：
- **JVM**：理解类加载过程、运行时数据区（堆、栈、方法区）、常见垃圾回收器（G1 / ZGC）思路，以及如何用 `jstack`、`jmap`、VisualVM / Arthas 排查 OOM 与 CPU 飙高；
- **并发与 JUC**：理解 Java 内存模型（JMM）、`volatile`、`synchronized`、`ReentrantLock`、CAS 原子类、`ThreadPoolExecutor` 核心参数与拒絶策略，**切忌在业务里随意 `new Thread()` 或无界队列线程池**。

### 4. 构建、测试与 Spring 生态

- 掌握 **Maven**（或 Gradle）依赖管理与多模块构建，使用 **JUnit 5 + Mockito** 编写单元与切片测试；
- 深入学习 **Spring Boot 3**：理解 IoC（控制反转）与 AOP（面向切面）核心原理、统一异常处理、参数校验（Bean Validation）、事务传播行为（`@Transactional` 失效的常见坑）；
- 数据访问掌握 **MyBatis-Plus** 或 Spring Data JPA，再结合 [SQL](/core-skills/sql)、Redis 与消息队列完成完整后端服务。

<LumNote>

不要花两个月啃老旧的 JSP、Servlet XML 配置、Struts 或 SSH 框架！直接学 **JDK 21 + Spring Boot 3 + MyBatis-Plus + PostgreSQL/MySQL + Redis**，把省下来的时间用来啃透并发、数据库和写出一个真正上线的项目。

</LumNote>

## 实践练习建议

1. **入门级：标准 Spring Boot REST API** — 实现校园二手/社团活动管理系统后端，包含 JWT 认证、统一响应与异常拦截、分页查询、OpenAPI 文档与 JUnit 5 测试。
2. **进阶级：高并发场景实战** — 加入优惠券/活动名额抢购模块，使用 Redis + Lua 脚本或分布式锁防超卖、异步队列削峰，并用 JMeter / wrk 做压测与性能调优记录。

## 精选资源

- [Dev.java（Oracle 官方现代 Java 教程）](https://dev.java/learn/)
- [Spring Boot 官方文档](https://docs.spring.io/spring-boot/)
- [JavaGuide（面试与基础速查）](https://javaguide.cn/) — 配合原理学习与查漏补缺，切忌只死背不写代码
- [《深入理解 Java 虚拟机》](/resources/books) / [《Effective Java》](/resources/books)
