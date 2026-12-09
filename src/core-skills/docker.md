# Docker

“在我电脑上明明能跑啊！”这句话听多了，你就知道为什么大家都要用 Docker 了。它把程序代码、运行时版本和系统依赖一起打进一个标准镜像里，让应用在你的笔记本、队友电脑和 Linux 服务器上跑在完全一致的环境里。

## 学习路线

<RoadmapView id="docker" />

## 先分清概念，再写 Dockerfile

- **镜像（Image）**是只读模板，按层叠加存储，可以缓存复用；
- **容器（Container）**是镜像跑起来的进程实例，底层靠 Linux 的 Namespace 隔离环境、Cgroup 限制资源，比开一整台虚拟机轻得多；
- 平时最常用的命令就几个：`docker run`、`docker ps -a`、`docker logs -f`、`docker exec -it <容器> sh`、`docker rm`、`docker rmi`。

写 `Dockerfile` 时，注意四件小事就能比胡乱拼凑好很多：

1. **顺着层缓存写**：先把 `package.json` / `pyproject.toml` / `go.mod` 拷进去装依赖，最后再拷业务源代码，改代码时就不会每次重装全部依赖；
2. **用多阶段构建**：第一阶段用完整环境编译打包，第二阶段只把最终产物拷进精简运行时镜像（如 `alpine` / `distroless`），镜像体积经常能从 1GB 压到几十 MB；
3. **写 `.dockerignore`**：把 `.git`、`node_modules`、`.venv`、`.env` 排除掉，既省体积又防误拷密钥；
4. **切非 root 用户**：线上容器尽量不要以 `root` 身份跑业务进程。

## 持久化、网络与 Compose

容器默认是临时的，删掉重建后里面写的普通文件就会消失：
- 数据库和上传文件务必挂 **Volume** 持久化；本地开发需要改代码热重载则用 **Bind Mount**；
- 放在同一个自定义桥接网络里的容器，可以直接通过**服务名互相访问**（比如连 `postgres:5432` 或 `redis:6379`），别硬编码 `localhost` 或容器内网 IP；
- 前后端加数据库一起跑时，写一份 `docker-compose.yml` 配好服务、网络、数据卷和 `healthcheck`，新队友拉下代码一句 `docker compose up -d` 就能起全套环境。

<LumNote>

平时学 PostgreSQL、MySQL 或 Redis，不用在自己电脑上折腾一堆卸载不干净的安装包，直接用 Docker 拉一个容器跑，用完即停，系统干干净净。

</LumNote>

## 练手任务

- 给自己写过的一个前后端项目补上多阶段 `Dockerfile` 和 `.dockerignore`，对比优化前后的 `docker images` 体积；
- 写一份 `docker-compose.yml` 同时编排「后端 + PostgreSQL + Redis」，配置数据卷和 `healthcheck`，删掉容器重新拉起验证数据还在。

## 参考资料

- [Docker 官方 Get Started](https://docs.docker.com/get-started/)
- [Docker — 从入门到实践](https://yeasy.gitbook.io/docker_practice)
- 延伸方向：[Linux ↗](/core-skills/linux) · [DevOps ↗](/directions/devops)
