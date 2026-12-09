# AI Engineer

AI Engineer（AI 应用工程师）和需要发论文、从头训练基础模型的算法研究员不同，日常工作是把现成大模型变成**稳定、可控、成本和延迟都能接受**的软件系统，比如检索问答、结构化抽取、自动化工作流和对话产品。

对本科生来说，这比卷纯算法研究岗现实得多。但前提也很明确：只会调一个模型接口做聊天框已经没有壁垒了，真正值钱的是软件工程功底、检索调优、量化评测和生产排障能力。

## 学习路线

<RoadmapView id="ai-engineer" />

## 从调 API 到工程落地

**先把模型特性和原生调用写稳**
有基本的 [Python](/languages/python)（或 [TypeScript](/languages/typescript)）异步后端能力就够起步。先弄懂 Token、上下文长度、温度参数、SSE 流式输出和首字延迟（TTFT）对体验的影响，直接用原生 SDK 封装带超时、重试和 Token 统计的调用层，先别急着套一层又一层厚重框架。

**结构化输出与工具调用**
想把大模型塞进正经业务流程里，输出不能是自由发挥的大段散文。用 JSON Schema / Pydantic / Zod 约束模型返回严格结构化数据，再搞懂 Function Calling：模型决定要查什么 → 你的后端执行真实查询 → 把结果回传给模型整理回复。

**认真做好 RAG（检索增强）**
把文档机械切块丢进向量库，效果往往很差。真要让知识库问答能用，重点多半花在检索而不是生成上：解析 PDF 时保留表格和标题层级、做好切块策略、用**向量 + BM25 混合检索**补齐专有名词召回、加一层 Rerank 精排，最后强制输出原文引用，查不到就明确拒答。

**评测（Evals）比玄学改 Prompt 管用得多**
靠自己聊两句“感觉还行”去改 Prompt，经常改好一个 Case 又把另外三个改坏。早点攒一份 50~100 条覆盖常见需求和刁钻边界的测试集：能用程序断言的（JSON 格式、检索召回率、工具是否选对）就写规则测试，开放问答再配合校准过的 LLM-as-a-Judge 跑分，同时接上链路追踪看清每次请求的上下文、延迟和开销。

**工作流、微调和私有部署**
能用确定性代码工作流（路由、并行、反思校验）解决的，就别硬上复杂的自主 Agent（需要动态规划时再看 [AI Agents ↗](/ai-data/ai-agents)）。补充新知识优先靠 RAG；只有要固定风格、压缩提示词成本或训练垂直小模型时，才值得考虑 SFT / LoRA 微调。本地试开源模型用 Ollama，生产部署再去了解 vLLM。

<LumNote>

刚开始学 AI 应用开发，尽量先用朴素的原生 SDK 和普通代码把检索、评测、流式返回写通。原理摸清了，以后看任何新框架都能几小时上手。

</LumNote>

## 练手方向

- 做一个结构化信息抽取工具：丢进去杂乱的网页、简历或论文，流式输出严格符合 Schema 的卡片，并统计耗时和 Token 消耗；
- 给开源技术文档或校园资料搭一套可评测的 RAG 问答系统，重点不是界面多炫，而是拿一份 50 题评测集对比“纯向量切块”和“混合检索 + Rerank”的准确率差异；
- 做成一个真正可访问的线上应用，补齐鉴权、限流、日志追踪和失败兜底。

## 参考资料

- [Anthropic Prompt Engineering Guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)
- [OpenAI Cookbook](https://cookbook.openai.com/)：结构化输出、RAG 与评测的实用代码示例
- [Hugging Face Learn](https://huggingface.co/learn)：开源模型、微调与生态免费课程
- 书籍可看 [书籍推荐](/resources/books) 里的 Chip Huyen《AI Engineering》
