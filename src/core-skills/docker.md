# Docker

“在我电脑上明明能跑啊！”——这句话曾让无数程序员和队友崩溃。Docker 通过容器技术把你的**应用程序代码、运行时版本、系统依赖库与启动配置**打包成一个标准化的不可变镜像，让应用在你的笔记本、同学的电脑和 Linux 云服务器上以完全一致的环境运行。

## 学习路线

<RoadmapView id="docker" />

## 分阶段核心掌握点

### 1. 分清镜像、容器与虚拟机

- **镜像（Image）**：只读的“安装盘模板”，由多层文件系统叠加而成，天然支持分层缓存复用；
- **容器（Container）**：镜像运行起来后的活体实例（本质上是受 Linux `Namespace` 隔离和 `Cgroup` 资源限制的进程），启动只需毫秒级，远比传统虚拟机轻量；
- 熟练掌握日常 CLI：`docker run`、`docker ps -a`、`docker logs -f`、`docker exec -it <id> sh`、`docker rm`、`docker rmi`。

### 2. 写出优雅、轻巧、安全的 Dockerfile

新手常把 Dockerfile 写成几 GB 的巨无霸，而且每次改一行代码都重新下载全部依赖。记住四条黄金法则：

1. **利用层缓存**：先把依赖清单（如 `package.json` / `pyproject.toml` / `go.mod`）拷贝进去安装依赖，再拷贝业务源代码；
2. **多阶段构建（Multi-stage Build）**：第一阶段用完整编译镜像构建产物，第二阶段只把最终产物拷贝到极简运行时镜像（如 `alpine` / `distroless`），镜像体积经常从 1GB 压到几十 MB；
3. **写好 `.dockerignore`**：排除 `.git`、`node_modules`、`.venv`、`.env` 和本地构建产物；
4. **生产环境使用非 root 用户**运行进程，降低容器逃逸风险。

### 3. 数据持久化与容器网络

**容器本身是临时的（Ephemeral），删掉容器里写入的普通文件就全没了！**
- 数据库、上传文件等需要持久化的数据，务必挂载 **Docker Volume**（生产推荐）或 **Bind Mount**（本地开发热重载）；
- 同一自定义 Bridge 网络下的容器可以通过**容器服务名直接互访**（内置 DNS），例如后端代码里直接连 `postgres:5432` 和 `redis:6379`，不要硬编码 `localhost` 或容器内网 IP！

### 4. 用 Docker Compose 一键编排多服务

真实项目通常包含“前端 + 后端 + 数据库 + Redis”。用一份 `docker-compose.yml` 定义所有服务、网络、数据卷、环境变量和 `healthcheck` 健康检查，任何新队友拉下仓库后只需一句：
```bash
docker compose up -d
```
就能在一分钟内拉起完整的开发或生产环境。

<LumNote>

学数据库（PostgreSQL / MySQL / Redis）时，别再把本机装得乱七八糟、卸载不干净了！直接用 Docker 一行命令拉起数据库容器，用完即停，干干净净。

</LumNote>

## 实践任务

1. 为自己的一个前端或后端项目编写多阶段 `Dockerfile` 与 `.dockerignore`，对比优化前后的 `docker images` 体积差异；
2. 写一份 `docker-compose.yml`，同时编排「你的后端服务 + PostgreSQL + Redis」，配置数据卷持久化与 `healthcheck`，验证删除并重建容器后数据依然完好无损。

## 精选资源

- [Docker 官方 Get Started 教程](https://docs.docker.com/get-started/)
- [Docker — 从入门到实践（中文开源书）](https://yeasy.gitbook.io/docker_practice)
- 进阶关联：[Linux ↗](/core-skills/linux) · [DevOps ↗](/directions/devops)
