# AI Engineer

AI Engineer（AI 应用工程师）是最近两年增长最迅猛的工程方向之一。与需要深厚数学功底和海量算力从头训练基础模型的“大模型算法研究员”不同，AI Engineer 的核心任务是：**把基础大模型可靠、低延迟、低成本地工程化，构建出真正能解决业务问题的 AI 产品与系统**。

> 现实提醒：只会调一下 OpenAI/Gemini API 做个聊天框“套壳 Demo”已经毫无门槛。真正稀缺的 AI Engineer，拼的是**扎实的软件工程能力 + 检索与上下文工程 + 严谨的评测（Eval）体系 + 生产级成本与安全控制**。

## 学习路线

<RoadmapView id="ai-engineer" />

## 分阶段学习建议

### 1. 软件工程地基 + 模型机制直觉

先具备扎实的 [Python](/languages/python)（或 [TypeScript](/languages/typescript)）异步与 Web 后端基础，再建立对 LLM 的准确心智模型：
- 理解 Tokenization、上下文窗口、温度（Temperature）、流式输出（SSE）、KV Cache 与首字延迟（TTFT）对产品体验的影响；
- 学会不依赖厚重黑盒框架，直接用原生 SDK 写出带重试、超时、流式响应和 Token 计费统计的健壮调用层。

### 2. 结构化输出与工具调用

把大模型从“聊天机器人”变成“软件系统的可靠组件”，关键在于约束输出：
- 掌握高质量系统提示词设计（角色、边界、约束、Few-shot 示例与思维链）；
- 使用 **JSON Schema / Pydantic / Zod** 实现强类型的 **Structured Outputs（结构化输出）**；
- 吃透 **Tool Calling（Function Calling）** 的协议交互：模型输出结构化调用意图 → 你的代码执行外部查询/写操作 → 将结果回传模型生成最终答复。

### 3. 生产级 RAG（检索增强生成）

RAG 绝不只是“把 PDF 切块丢进向量库”那么简单。想做好 RAG，必须搞懂整条检索链路：
- 文档解析（处理表格、标题层级与代码块）与合理的切块（Chunking）策略；
- **混合检索（向量语义检索 + BM25 关键词检索）** + **Rerank（重排模型）**，大幅提升召回精准度；
- 为生成结果加上可点击的**原文引用溯源**，并在知识库无相关内容时明确拒答以抑制幻觉。

### 4. 评测（Evals）与可观测性（最拉开差距的一步）

很多新手做 AI 项目全靠“肉眼聊两句感觉还行”，一改 Prompt 就按倒葫芦起了瓢：
- 尽早建立包含真实场景与边界 Case 的**离线评测集（Golden Dataset）**；
- 结合确定性断言（JSON 格式、关键词、召回率 Recall@K）与 **LLM-as-a-Judge** 自动化跑分；
- 接入链路追踪（如 Langfuse / Phoenix / OpenTelemetry），看清每次调用的完整上下文、延迟分布与 Token 消耗。

### 5. 工作流编排、微调边界与私有部署

- 优先用清晰的代码工作流（路由、并行、反思验证）解决问题，必要时再引入自主 Agent（详见 [AI Agents ↗](/ai-data/ai-agents)）；
- 理解 **Prompt / RAG vs 微调（SFT / LoRA）** 的取舍：补充新知识优先用 RAG，改变固定输出风格、压缩提示词成本或领域专用小模型再考虑微调；
- 了解本地与私有化推理工具（**Ollama**、**vLLM**）与基础安全护栏（防 Prompt 注入、敏感信息脱敏）。

<LumNote>

不要一开始就迷信复杂的编排框架。先用最朴素的 Python/TS 代码把 API 调用、检索、评测和日志写通，你会对大模型系统的每一处瓶颈了如指掌。

</LumNote>

## 项目实战阶梯

1. **入门级：结构化数据提取 / 智能总结工具** — 输入杂乱的网页、论文或简历，输出严格符合 Schema 的结构化卡片，带流式前端与 Token 统计。
2. **进阶级：可评测的高精度知识库问答（RAG）** — 对校内文档或开源技术文档构建混合检索 + Rerank + 引用溯源的问答系统，并附带至少 50 条测试题的评测对比报告（优化前 vs 优化后）。
3. **简历级：端到端线上 AI 应用** — 具备用户体系、流式交互、工具调用、链路追踪与自动化 Eval 流水线，能清楚讲出你如何把响应延迟压低、把准确率拉高、把单次成本降下来。

## 精选资源

- [Anthropic Engineering Blog & Prompt Engineering Guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) — 极具工程含金量的实践指南
- [OpenAI Cookbook](https://cookbook.openai.com/) — 覆盖结构化输出、RAG、Eval 的实用代码示例
- [Chip Huyen《AI Engineering》](/resources/books) — 系统梳理现代 AI 应用工程全貌的口碑好书
- [Hugging Face Course](https://huggingface.co/learn) — 免费且高质量的开源模型与微调实战课程
