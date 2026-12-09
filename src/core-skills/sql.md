# SQL

SQL 用了快五十年，至今还是操作关系型数据库的通用语言。不管以后做后端、全栈还是数据分析，只要业务要持久化存数据，SQL 都会反复用到。

新手练标准 SQL 推荐直接从 **PostgreSQL**（规范且功能全）或 **SQLite**（单文件零配置，随开随练）入手；如果目标是国内 Java 后端校招，再补一下 MySQL（InnoDB）的索引和锁细节就行。

## 学习路线

<RoadmapView id="sql" />

## 写查询前先记住执行顺序

很多人写聚合查询报错，是因为以为 SQL 按从上到下的书写顺序执行。实际逻辑顺序是：

`FROM / JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`

理解了这条顺序，就能分清 `WHERE`（分组前过滤行）和 `HAVING`（分组后过滤组），也能理解为什么 `SELECT` 里起的别名不能直接拿去 `WHERE` 里用。

## 几个容易踩的坑

- **`NULL` 不是普通值**：`col = NULL` 永远不会为真，判空必须写 `IS NULL` / `IS NOT NULL`；`COUNT(*)` 会算空行，`COUNT(col)` 会忽略 `NULL`；
- **`LEFT JOIN` 的过滤位置**：条件写在 `ON` 里是关联前过滤右表，写在 `WHERE` 里可能会把原本保留的 `NULL` 左表行一并筛掉；
- **金额别用浮点型**：存钱一律用定点数 `DECIMAL / NUMERIC`（或者以“分”为单位存整数），不要用 `FLOAT / DOUBLE`；
- **善用 CTE 和窗口函数**：嵌套三层子查询很难读，改成 `WITH ... AS (...)` 清爽很多；`ROW_NUMBER()`、`RANK()`、`LAG()`/`LEAD()` 这些窗口函数写“每组前 N 名”和“留存/环比”非常顺手。

## 建表、索引与事务

- 主键、外键、`NOT NULL`、`UNIQUE`、`CHECK` 这些约束能放数据库就放数据库，别把数据完整性全压在业务代码的 `if` 上；
- 了解一/二/三范式怎么避免冗余和更新异常，也知道读多写少场景何时可以刻意留一点冗余字段；
- 搞清楚事务 ACID、常见隔离级别（`READ COMMITTED` / `REPEATABLE READ`）以及 B+ 树索引和最左前缀原则；遇到慢 SQL，第一时间跑 **`EXPLAIN ANALYZE`** 看是不是走了全表扫描；
- **防 SQL 注入**：任何来自外部的输入，一律用参数化查询或安全 ORM 绑定参数，绝对不要字符串拼接 SQL。

## 练手任务

- 刷一遍浏览器里的免费互动站 **[SQLBolt](https://sqlbolt.com/)** 和 **[PostgreSQL Exercises](https://pgexercises.com/)**，把 `JOIN`、聚合和窗口函数写熟；
- 自己给“课程与选课系统”建几张表，脚本灌入 10 万条模拟数据，实际跑一跑加索引前后的 `EXPLAIN ANALYZE` 耗时对比。

## 参考资料

- [SQLBolt](https://sqlbolt.com/)：边看边在网页里写 SQL 实时校验
- [PostgreSQL Exercises](https://pgexercises.com/)：质量很高的进阶查询题库
- [Use The Index, Luke! 中文版](https://use-the-index-luke.com/zh-hans)：把索引原理和慢查询讲得很透
- [PostgreSQL 官方文档](https://www.postgresql.org/docs/)
