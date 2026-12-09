# DevOps

DevOps 管的是代码写完之后的事：怎么自动测试、打包构建、安全发布到线上、监控运行状态，以及半夜出故障怎么尽快定位和回滚。它不是只会重启服务器的网管工作，核心是把重复运维操作全写成代码和自动化流水线。

纯运维或 SRE 的校招坑位比常规开发少不少，很多团队也更愿意招有开发经验的人转岗。不过就算你以后做后端或全栈，把这条路线里 Linux、Docker、CI/CD 和基础监控掌握了，干活和面试都会加分很多。

## 学习路线

<RoadmapView id="devops" />

## 推进顺序

**1. Linux、网络与脚本**
所有云原生工具底层跑的都是 [Linux](/core-skills/linux)。先把权限、进程、`systemd`、日志查看，以及端口和网络排查（`ss`、`dig`、`curl`、防火墙）练熟。日常小自动化用 [Bash](/core-skills/bash)，逻辑一复杂就换 [Python](/languages/python) 或 [Go](/languages/go)。

**2. CI/CD 流水线**
先从 **GitHub Actions** 入手，给自己的项目配上自动跑 Lint、单元测试、构建镜像和发布，把手工登录服务器 `git pull` 的习惯改掉。进公司后遇到 GitLab CI 或 Jenkins，概念基本相通。

**3. Docker 与 Kubernetes**
先把 [Docker](/core-skills/docker) 写顺（多阶段构建、减小镜像体积、非 root 运行、Docker Compose 编排）。确实需要多副本滚动更新、自动恢复时，再看 **Kubernetes** 的 Pod、Deployment、Service、Ingress 和 Helm。学生练 K8s 不用花大钱买云集群，本机跑 `kind` 或 `k3s` 就够折腾。

**4. 基础设施即代码与监控**
云上资源多了之后，手工在网页控制台点配置很容易漏、也难回溯。了解一下用 **Terraform** 声明式管理云资源，以及 **Prometheus + Grafana**（指标）、**Loki**（日志）这套常见观测组合。

<LumNote>

练运维不需要多贵的设备。一台几十块钱的学生云服务器，或者本机装虚拟机加 Docker，就足够你完整练完部署、HTTPS、监控告警和模拟故障排查。

</LumNote>

## 练手任务

- 给自己写过的前后端项目配一套完整生产环境：多阶段 Dockerfile + Compose + Nginx/Caddy 自动 HTTPS + GitHub Actions 自动测试部署；
- 在测试机上装一套 Prometheus + Grafana + Node Exporter，故意制造一次磁盘占满或 CPU 跑满，测试告警能不能发出来，再写一份排查记录；
- 用 `k3s` + Helm 部署一个包含 Web 服务和数据库的多容器应用，试一次滚动更新和回滚。

## 参考资料

- [Docker 官方文档](https://docs.docker.com/)
- [Kubernetes 中文文档](https://kubernetes.io/zh-cn/docs/home/)
- [GitHub Actions 文档](https://docs.github.com/zh/actions)
- [Google SRE Book（免费在线）](https://sre.google/sre-book/table-of-contents/)：讲清可靠性和运维工程思路的好书
