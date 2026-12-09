# DevOps

DevOps（开发运维）关注的是软件从“本地能跑”到“线上高可用、可自动发布、出故障能秒级定位并恢复”的全生命周期工程。它不是“只会重启服务器的网管”，而是把运维工作彻底代码化、自动化的软件工程方向。

> 现实提醒：纯 DevOps / SRE 校招岗位数量明显少于开发岗，且对排障经验要求较高。但**哪怕你未来做后端或全栈，掌握 DevOps 路线的前 60%（Linux + Docker + CI/CD + 监控）也会让你在团队里极其稀缺**。

## 学习路线

<RoadmapView id="devops" />

## 分阶段学习建议

### 1. Linux、网络与脚本自动化

DevOps 的一切都建立在系统功底之上：
- 深入掌握 [Linux](/core-skills/linux) 文件系统、用户权限、进程信号、`systemd` 服务管理以及网络排查（`ss`、`dig`、`curl`、`tcpdump`、防火墙规则）；
- 熟练编写健壮的 [Bash](/core-skills/bash) 脚本处理日常自动化，遇到复杂逻辑则切换到 [Python](/languages/python) 或 [Go](/languages/go)。

### 2. Git 协作与 CI/CD 流水线

- 熟悉分支发布模型（Trunk-Based / GitHub Flow）与语义化版本；
- 熟练使用 **GitHub Actions**（或 GitLab CI）搭建持续集成流水线：每次提交自动跑 Lint、单元测试、构建产物、安全扫描并部署到测试/生产环境。

### 3. 容器化与 Kubernetes 编排

- 先把 [Docker](/core-skills/docker) 吃透：镜像分层、多阶段构建、最小基础镜像、非 root 安全运行、卷持久化与 Docker Compose 本地编排；
- 再循序渐进学习 **Kubernetes（K8s）**：理解 Pod、Deployment、Service、Ingress、ConfigMap/Secret、资源配额与滚动更新，本地可用 `kind` 或 `k3s` 搭建实验集群。

### 4. 基础设施即代码（IaC）与可观测性

- 拒绝纯手工在云控制台点按钮：学习用 **Terraform** 声明式管理云资源，了解 Ansible 配置管理与 ArgoCD 的 GitOps 理念；
- 建立可观测性三大支柱意识：
  - **Metrics（指标）**：Prometheus 采集 + Grafana 仪表盘；
  - **Logs（日志）**：结构化日志采集（Loki / ELK）；
  - **Traces（链路追踪）**：OpenTelemetry 定位跨服务慢请求。

<LumNote>

学生练 DevOps 不需要买昂贵的云集群。一台 100 元/年的学生机，或者本机跑几个 Docker 容器 + `k3s`，就足够复现 90% 的真实发布与排障场景。

</LumNote>

## 项目实战阶梯

1. **入门级：全自动发布流水线** — 给自己的前后端项目写好生产级多阶段 Dockerfile + Compose + Nginx/Caddy HTTPS，并配置 GitHub Actions 实现 push 即自动测试和零停机部署。
2. **进阶级：自建监控与告警栈** — 在测试服务器上部署 Prometheus + Grafana + Node Exporter + Loki，模拟 CPU 打满、内存泄漏或服务宕机，配置告警通知并写一份故障演练报告。
3. **简历级：微型云原生平台实战** — 用 `k3s` + Helm + Terraform/ArgoCD 编排多服务应用，实现灰度发布、自动扩缩容（HPA）与完整链路追踪。

## 精选资源

- [Kubernetes 官方中文文档](https://kubernetes.io/zh-cn/docs/home/)
- [Docker 官方文档](https://docs.docker.com/)
- [Google SRE Book（免费在线阅读）](https://sre.google/sre-book/table-of-contents/) — 理解现代可靠性工程的必读经典
- [GitHub Actions 文档](https://docs.github.com/zh/actions)
