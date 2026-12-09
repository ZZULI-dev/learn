# AI Agents

AI Agents（人工智能智能体）关注的是如何让大模型突破“一问一答”的局限，拥有**拆解目标、自主选择并调用工具、感知执行反馈、读写长期记忆并在循环中自我修正**的能力。从 Coding Agent 到深度研究助手，智能体正成为下一代软件的核心形态。

> 工程铁律：**能用确定性代码或固定工作流（Workflow）稳定解决的问题，就不要硬上自主 Agent。** Agent 的价值在于处理步骤无法预先穷举、需要根据环境反馈动态决策的开放式任务。

## 学习路线

<RoadmapView id="ai-agents" />

## 分阶段学习建议

### 1. 建立清晰的核心范式

不要被满天飞的新名词吓住，现代 Agent 的底座非常简洁：
- **核心循环（Agent Loop / ReAct）**：`观察当前上下文 → 推理决策 → 调用工具 → 获取真实环境反馈 → 决定继续行动还是结束回复`；
- **Context Engineering（上下文工程）**：决定 Agent 聪明程度的关键，往往不是换了某个神奇框架，而是“在每一步中，你把什么信息以什么结构塞进了有限的上下文窗口”。

### 2. 工具设计与 MCP 协议

工具是 Agent 的“手和眼”：
- 写好一个工具比写十句玄学提示词更管用：清晰的命名、精准的参数描述、**对模型友好的报错信息**（告诉模型错在哪里以及如何修正，而不是甩一坨堆栈）；
- 掌握 **MCP（Model Context Protocol）** 标准协议，学会编写自己的 MCP Server，让同一个工具生态可以被不同客户端与智能体复用；
- 涉及代码执行、文件修改或外部写入时，必须建立**沙箱隔离**与**高风险操作人工确认（Human-in-the-Loop）**。

### 3. 记忆、状态与上下文管理

长任务跑上十几轮工具调用后，上下文很快就会膨胀、发散甚至遗忘最初目标：
- **短期上下文治理**：工具返回过长时截断/落盘按需读取，阶段性任务结束后进行上下文压缩摘要；
- **持久化记忆与 Checkpoint**：保存会话状态与中间步骤，支持失败后断点续跑，以及跨会话记住用户偏好或项目规范。

### 4. 多智能体协作与 Coding Agent 剖析

- 学会在合适时机拆分 **Subagent（子智能体）**：例如把“大范围代码检索”丢给只读子智能体，避免海量中间文件把主智能体的上下文撑爆；
- 拆解现代 **Coding Agent**（如读取文件、正则搜索、精准 Diff 编辑、运行测试验证、根据测试失败自我修复的闭环），这是学习 Agent 工程架构最好的教科书。

### 5. 轨迹评测与安全护栏

Agent 因为有多步自主决策，单步 95% 的准确率连跑 10 步就会跌到 60%：
- 必须对完整执行**轨迹（Trajectory）**进行评测：不仅看最终结果对不对，还看是否调用了多余工具、是否陷入死循环、Token 与耗时是否可控；
- 设置最大步数熔断、重复调用检测、最小权限原则，以及防范来自外部网页/文档的**间接提示注入（Indirect Prompt Injection）**。

<LumNote>

学 Agent 最好的方式，是**不借助任何重量级框架，用不到 200 行 Python 或 TypeScript 手写一个带文件读写和终端工具的最小 ReAct Agent**。亲手写过一次循环，市面上所有 Agent 框架的原理瞬间透明。

</LumNote>

## 项目实战阶梯

1. **入门级：200 行原生 ReAct CLI Agent** — 只用模型原生 API，实现包含搜索/计算/读写本地文件 3 个工具的终端助手，打印每一步思考与工具轨迹。
2. **进阶级：自定义 MCP Server + 垂直工作流 Agent** — 为校园教务、GitHub 仓库巡检或个人知识库编写标准 MCP Server，结合 HITL 确认机制完成真实提效。
3. **简历级：带沙箱与基准评测的专用智能体** — 例如自动化 PR 代码审查 Agent、数据清洗与图表生成 Agent 或轻量 Coding Agent，配备隔离执行环境、可视化轨迹追踪与至少 30 个任务的自动化基准测试集。

## 精选资源

- [Anthropic: Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) — 必读！最透彻地讲清 Workflow 与 Agent 边界的经典长文
- [Model Context Protocol (MCP) 官方文档](https://modelcontextprotocol.io/)
- [Hugging Face Agents Course](https://huggingface.co/learn/agents-course/) — 免费的交互式智能体实战课程
- 前置关联：[AI Engineer ↗](/ai-data/ai-engineer) · [Python ↗](/languages/python) · [Docker ↗](/core-skills/docker)
