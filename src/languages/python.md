# Python

Python 语法直观、生态大，写自动化脚本、做数据分析、搞 AI 应用或者搭快速后端都很顺手，也是很多人零基础入门的第一门语言。

上手快不代表可以写得随意。真要放到团队项目或线上跑，类型标注、隔离环境、自动测试一样不能少。

## 学习路线

<RoadmapView id="python" />

## 几个值得早点养成的好习惯

**别只停在语法，注意对象模型和常见坑**
先熟练用好 `list`、`tuple`、`dict`、`set` 和推导式，顺带记住复杂度差异（`dict`/`set` 查找是 $O(1)$，`list` 的 `in` 查找是 $O(n)$）。新手最常踩的一个坑是把可变对象 `[]` 或 `{}` 写成函数默认参数，导致多次调用互相污染；操作文件和连接时习惯用 `with`，捕获异常尽量写具体异常类型，别裸写 `except:`。

**用上现代工具链，少在环境上浪费时间**
以前学 Python 很容易被 `pip` 版本冲突和系统环境搞崩，现在简单很多：

- 环境与包管理直接用 **[uv](https://docs.astral.sh/uv/)**，建虚拟环境、锁依赖和切 Python 版本一条命令搞定，尽量不要再往全局系统环境里直接 `pip install`；
- 格式化与代码检查用 **[Ruff](https://docs.astral.sh/ruff/)**，配合 `Pyright` 或 `Mypy` 做静态类型检查；
- 测试统一用 **Pytest**，写完工具函数顺手补几个断言和参数化用例。

**类型标注、标准库与并发**
现在写 Python 建议从一开始就习惯写 Type Hints，内部数据模型用 `@dataclass`，接口和配置边界用 **Pydantic** 校验。标准库里 `pathlib`（比 `os.path` 好用）、`json`、`re`、`logging`、`collections`、`itertools` 平时用得最多。

并发方面分清场景：网络请求、调 API 这种 I/O 密集任务用 `asyncio`（如 `httpx`）或多线程；纯计算密集型任务因为 GIL 限制，要换多进程或者借助 NumPy / C / Rust 扩展。

## 下一步选方向

基础写顺后，按兴趣挑一个生态练项目就行：

- 做 Web 后端：看 **FastAPI**（或重管理后台的 Django），配一个 [SQL](/core-skills/sql) 数据库；
- 做 AI 或数据：看 NumPy / Pandas / PyTorch，接着走 [AI Engineer](/ai-data/ai-engineer) 或 [Data Science](/ai-data/data-science)；
- 做效率小工具：用 `pathlib` + `Typer` 写个自动整理下载目录、批量处理 Markdown 或抓接口数据的命令行脚本，配上 Pytest 测试。

## 参考资料

- [Python 官方中文教程](https://docs.python.org/zh-cn/3/tutorial/)
- [uv 官方文档](https://docs.astral.sh/uv/) / [Ruff 官方文档](https://docs.astral.sh/ruff/)
- [FastAPI 中文文档](https://fastapi.tiangolo.com/zh/)
- 进阶书籍可以看 [书籍推荐](/resources/books) 里的《流畅的 Python》
