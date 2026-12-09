# Java

Java 在国内企业级后端和校招里岗位基数最大，靠的是成熟的 JVM、Spring Boot 生态和不错的长期可维护性。

相对的，学 Java 的人也最多，国内面试很喜欢往底层挖——集合源码、JVM 内存与 GC、JUC 并发、MySQL 索引和锁几乎是标配。现在入门直接装 **JDK 17 或 JDK 21（LTS）**，别再顺着十年前的老视频学 JSP、Servlet XML 配置或 SSH 了。

## 学习路线

<RoadmapView id="java" />

## 分块推进建议

**Java 核心与现代写法**
面向对象（封装、继承、多态、接口）、泛型、枚举、注解和异常体系是地基，顺手把 JDK 17/21 的 `record`、`switch` 模式匹配、文本块、`Optional` 和 `try-with-resources` 用起来，代码会清爽很多。

**集合与 Stream**
`ArrayList`、`LinkedList`、`HashMap`、`ConcurrentHashMap` 和 `PriorityQueue` 不光要会调 API，最好把扩容逻辑、哈希冲突处理和线程安全机制看明白。日常集合转换多用 Lambda 和 Stream API。

**JVM 与并发**
这块别光背面试题，结合工具亲手看一遍印象深得多：
- 搞懂类加载、堆/栈/元空间布局和常见 GC（G1 / ZGC）的大致思路，学会用 `jstack`、`jmap`、VisualVM 或 Arthas 看线程栈和内存占用；
- 吃透 Java 内存模型（JMM）、`volatile`、`synchronized`、`ReentrantLock`、CAS，以及 `ThreadPoolExecutor` 的核心参数和拒绝策略——业务里别随意 `new Thread()`，也别直接用无界队列线程池。

**构建、测试与 Spring Boot 3**
用 Maven（或 Gradle）管理依赖，用 JUnit 5 + Mockito 写单元测试，日志统一走 SLF4J 别用 `System.out.println`。框架直接上手 **Spring Boot 3**，理解 IoC、AOP、统一异常处理、Bean Validation 参数校验和 `@Transactional` 失效的常见原因；数据层选 MyBatis-Plus 或 Spring Data JPA，再把 [SQL](/core-skills/sql) 和 Redis 接起来。

<LumNote>

准备 Java 面试时，八股资料适合拿来查漏补缺，但千万别变成纯背诵。每个概念尽量写几十行复现代码或进源码看两眼，被面试官顺着追问两层才不会卡壳。

</LumNote>

## 练手方向

- 用 Spring Boot 3 + PostgreSQL/MySQL 写一个校园活动或二手交易后端，配齐 JWT 认证、参数校验、全局异常处理、OpenAPI 文档和 JUnit 5 测试；
- 在此基础上加一个有并发争抢的场景（比如名额抢报或领券），用 Redis + Lua 或数据库锁防超卖，再跑一次压测看接口耗时变化。

## 参考资料

- [Dev.java 官方现代 Java 教程](https://dev.java/learn/)
- [Spring Boot 官方文档](https://docs.spring.io/spring-boot/)
- [JavaGuide](https://javaguide.cn/)：适合查概念与复习，配合写代码和看书一起用
- 进阶书单见 [书籍推荐](/resources/books)（《Effective Java》《深入理解 Java 虚拟机》）
