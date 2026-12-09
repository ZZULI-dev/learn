# SQL

SQL（Structured Query Language）是操作关系型数据库的通用语言，诞生近半个世纪依然无可替代。无论你做后端、全栈、数据分析还是 AI 应用，**只要业务有持久化数据，扎实掌握 SQL 都会带来极高的长期回报**。

> 数据库选型建议：初学者学习标准 SQL，最推荐从 **PostgreSQL**（现代功能最全、严格规范）或 **SQLite**（零配置单文件，随时可练）入手；如果目标是国内 Java 传统后端校招，再补齐 **MySQL（InnoDB）** 的索引与锁细节即可。

## 学习路线

<RoadmapView id="sql" />

## 分阶段学习建议

### 1. 查询执行顺序与基础语法

新手写错聚合查询，多半是因为误以为 SQL 是按书写顺序执行的。牢记它的**逻辑执行顺序**：
`FROM / JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`。
- 理解 `WHERE`（分组前过滤行）与 `HAVING`（分组后过滤组）的区别；
- 警惕 **`NULL` 的三值逻辑**：`col = NULL` 永远不是 true，判断空值必须用 `IS NULL` / `IS NOT NULL`，并且 `COUNT(*)` 与 `COUNT(col)` 对 `NULL` 的统计行为不同。

### 2. 多表关联、CTE 与窗口函数

- 彻底分清 `INNER JOIN`、`LEFT JOIN`（以及容易出错的“过滤条件写在 `ON` 还是 `WHERE` 里”）；
- 用 **CTE（`WITH ... AS (...)`）** 拆解复杂嵌套子查询，让 SQL 像分段代码一样清晰易读；
- 掌握**窗口函数（Window Functions）**（`ROW_NUMBER()`、`RANK()`、`SUM() OVER (PARTITION BY ... ORDER BY ...)`），轻松写出“每组 Top N”、“累计求和”、“环比同比”等高频业务查询。

### 3. 数据建模与表约束

好的表设计能帮业务代码挡掉一半 Bug：
- 善用数据库自带的强约束：**主键（Primary Key）、外键（Foreign Key）、`NOT NULL`、`UNIQUE`、`CHECK`**，不要把所有数据一致性都寄托在应用层 `if` 判断上；
- 理解一/二/三范式（消除冗余与更新异常），也知道在读多写少场景下何时可以**有意识地适度反范式**；
- 金额一律使用定点数 **`DECIMAL / NUMERIC`**（或以“分”为单位存整数），**绝对不要用 `FLOAT / DOUBLE` 存钱**。

### 4. 事务、索引与执行计划

- **ACID 与事务隔离级别**：理解脏读、不可重复读、幻读以及 `READ COMMITTED` / `REPEATABLE READ` 的真实行为；
- **B+ 树索引与最左前缀原则**：学会用 **`EXPLAIN` / `EXPLAIN ANALYZE`** 看懂查询是否走了索引（`Index Scan` vs 全表扫描 `Seq Scan`），避免在索引列上套函数导致索引失效；
- **安全铁律**：永远使用**参数化查询（Prepared Statements）**或安全 ORM 绑定参数，绝对禁止字符串拼接用户输入来拼 SQL（防范 SQL 注入）。

<LumNote>

不要只用 ORM 点点点就以为不用学 SQL！项目一旦数据量上到十万、百万级，定位慢查询、设计联合索引和写复杂报表，拼的全是原生 SQL 功底。

</LumNote>

## 实践任务

1. 通关免费互动练习站 **[SQLBolt](https://sqlbolt.com/)** 和 **[PostgreSQL Exercises](https://pgexercises.com/)**，把 `JOIN`、聚合和窗口函数练到信手拈来；
2. 自己为一门“校园课程与选课系统”设计完整表结构（学生、课程、选课记录、成绩），插入 10 万条模拟数据，对比加索引前后的 `EXPLAIN ANALYZE` 耗时变化。

## 精选资源

- [SQLBolt 交互式免费入门](https://sqlbolt.com/) — 边读边在浏览器里写 SQL 实时校验
- [PostgreSQL Exercises](https://pgexercises.com/) — 进阶窗口函数与复杂查询绝佳题库
- [Use The Index, Luke!（中文版）](https://use-the-index-luke.com/zh-hans) — 把数据库索引原理讲得最透彻的免费站点
- [PostgreSQL 官方文档](https://www.postgresql.org/docs/)
