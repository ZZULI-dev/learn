# Full Stack

全栈不是前后端每一块都精通，而是能一个人把「页面 → 接口 → 数据库 → 部署上线」整条链路跑通。做个人产品、参加黑客松、进小团队，或者一个人把脑子里的点子周末做出来，全栈非常顺手。

> 校招里纯“前后端都会一点”其实不占便宜，因为大家简历上的技术栈太像了。比较稳的做法是先在 [Frontend](/directions/frontend) 或 [Backend](/directions/backend) 里选一边扎深，另一边补到能独立交付项目的程度。

## 学习路线

<RoadmapView id="full-stack" />

## 怎么搭配技术栈更省心

如果你刚开始做全栈，最省精力的是 **TypeScript 一把梭**：

- 用 **Next.js（React）** 或 **Nuxt（Vue）** 搭配 Tailwind CSS 写页面；
- 服务端接口直接用同一套 TypeScript（Route Handlers、Server Actions 或 Hono），前后端共用类型和 Zod 校验，能省掉大量联调时的字段对不上问题；
- 数据库直接选 **PostgreSQL**，配合 Drizzle 或 Prisma 管理表结构和迁移，但别完全把 ORM 当黑盒，生成的 [SQL](/core-skills/sql) 还是要看得懂。

当然，如果你原本主打 Go、Java 或 Python，用熟悉的服务端语言配 Vue/React 前端也完全没问题。

## 真实项目里容易漏掉的几件事

做完增删改查只是开始，一个能给别人用的产品通常还会碰到：

- **登录和权限**：Cookie Session 或 OAuth 登录、退出失效、接口里严格检查当前用户能不能改这条数据；
- **文件存储**：图片和附件传到 S3 兼容对象存储（如 Cloudflare R2 / MinIO），别直接塞数据库或全放本地磁盘；
- **异步操作**：发邮件、调第三方慢接口尽量放到后台任务里，别卡住用户请求；
- **上线与观测**：小项目挂 Vercel / Cloudflare 很快，但也建议自己买台小主机用 [Docker](/core-skills/docker) + Nginx/Caddy 配一次 HTTPS，再接上基础错误追踪（如 Sentry），出线上报错能第一时间知道。

## 做点什么练手

与其复刻一个庞大到写不完的电商，不如选身边真用得上的小需求：

- 带账号的书签整理工具、课程笔记站或校园二手/拼车信息墙；
- 支持 Markdown 发布、图片上传、评论和站内搜索的内容社区；
- 结合自己感兴趣的小痛点（或者接入大模型 API）做一个真正上线、有真实访问者的工具站，发到群里让大家提反馈再迭代两版。

## 参考资料

- [Full Stack Open 中文版](https://fullstackopen.com/zh/)：赫尔辛基大学的免费现代全栈课，内容很扎实
- [Next.js Learn](https://nextjs.org/learn) / [Nuxt 文档](https://nuxt.com/docs)
- [Drizzle ORM 文档](https://orm.drizzle.team/) / [Hono 文档](https://hono.dev/)
