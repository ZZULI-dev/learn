# Full Stack

全栈（Full Stack）意味着你能独立打通「页面交互 → 服务端接口 → 数据库存储 → 部署上线」的完整链路。对个人开发者、黑客松、外包/创业团队和 AI 应用时代的产品工程师来说，全栈是执行力最强的技能组合。

> 现实提醒：校招市场上，纯“前后端都只懂皮毛”的全栈很容易陷入两头不讨好。最稳妥的成长路径是 **“T 型能力结构”**——先在 [Frontend](/directions/frontend) 或 [Backend](/directions/backend) 中选一侧扎深，再把另一侧补齐到能够独立上线产品的水平。

## 学习路线

<RoadmapView id="full-stack" />

## 分阶段学习建议

### 1. 用同一门语言降低心智切换成本

对学生和独立开发者而言，**TypeScript 全栈**是目前效率最高、生态最统一的路线：
- 前端使用 **React + Next.js**（或 **Vue + Nuxt**）配合 Tailwind CSS；
- 后端直接在同一套代码库或独立服务里使用 TypeScript（Next.js Route Handlers / Server Actions / Hono / NestJS），前后端共享类型定义，极大减少联调踩坑；
- 如果你主攻后端（如 Go / Java / Python），也完全可以采用“后端主语言 + Vue/React 前端”的双栈组合。

### 2. 数据建模与 ORM 实战

- 主力数据库推荐直接上 **PostgreSQL**（功能强大、扩展丰富，连向量检索都能顺手支持）；
- 使用 **Drizzle ORM** 或 **Prisma** 管理 Schema 迁移和类型安全查询，但千万别完全依赖 ORM 黑盒——你依然要看得懂生成的 [SQL](/core-skills/sql) 和索引；
- 配合 Redis 处理登录态、限流与高频缓存。

### 3. 鉴权、文件与异步任务

真实产品远不止增删改查，还要补齐这些高频能力：
- 身份认证（Cookie Session / OAuth 登录）与基于角色的权限控制；
- 对象存储（S3 兼容存储，如 Cloudflare R2 / MinIO）处理图片与文件直传，不要把大文件塞进数据库；
- 邮件发送、定时任务与后台队列处理耗时操作。

### 4. 一键部署与上线闭环

- 轻量项目可直接用 Vercel / Cloudflare 部署，配合托管 PostgreSQL 快速验证想法；
- 进阶务必学会在自己的云服务器上用 [Docker](/core-skills/docker) Compose + Nginx/Caddy 配置 HTTPS 反向代理，再用 GitHub Actions 打通自动发布，并接入基础错误追踪（如 Sentry）。

<LumNote>

全栈最大的快乐是“今天想到的点子，周末就能发一个链接给同学用”。先上线一个能解决真实小痛点的 MVP，再根据反馈迭代，比闭门造车半年强十倍。

</LumNote>

## 项目实战阶梯

1. **入门级：全栈工具站** — 例如带用户登录的在线待办/书签管理、校园拼车/二手发布墙，打通前后端鉴权与数据库 CRUD。
2. **进阶级：内容/社区平台** — 支持富文本或 Markdown 创作、图片上传、评论通知、全文搜索、SEO 优化与响应式适配。
3. **简历级：真实运营的 SaaS / AI 产品** — 接入第三方登录或大模型能力，有真实访问数据、完整监控日志、自动化测试与 CI/CD 流水线。

## 精选资源

- [Full Stack Open（赫尔辛基大学）](https://fullstackopen.com/zh/) — 极高口碑的免费现代全栈课程，含中文版
- [Next.js 官方 Learn 教程](https://nextjs.org/learn) / [Nuxt 官方文档](https://nuxt.com/docs)
- [Drizzle ORM 文档](https://orm.drizzle.team/) / [Hono 文档](https://hono.dev/)
