# Python

Python 以极其清晰的语法和庞大的生态闻名，是**人工智能、数据科学、自动化脚本与快速后端原型**的事实标准语言，也是零基础建立编程直觉最友好的第一门语言。

> 现实定位：Python 写起来快，但别因此把它当成“玩具脚本语言”。能写出**类型清晰、结构规范、环境可复现、测试完善**的工程化 Python 代码，才是企业和开源项目真正需要的水平。

## 学习路线

<RoadmapView id="python" />

## 分阶段学习建议

### 1. 基础语法与核心数据结构

重点吃透 Python 最常用的四个内置容器及其时间复杂度直觉：
- `list`、`tuple`、`dict`、`set` 与切片、推导式（Comprehension）；
- 理解可变对象（Mutable）与不可变对象（Immutable），避开新手必踩大坑——**永远不要把可变对象 `[]` / `{}` 当作函数默认参数**；
- 熟练使用 `with` 上下文管理器操作文件与连接，规范捕获具体异常而不是裸写 `except:`。

### 2. 地道特性与现代类型标注

现代 Python 项目早已不是“动态类型随便飞”的时代：
- 掌握迭代器、生成器（`yield`）与装饰器（`@decorator`），理解惰性求值如何节省内存；
- 从一开始就养成写 **Type Hints（类型标注）** 的习惯，配合 `dataclass` 或 **Pydantic** 定义清晰的数据模型。

### 3. 现代 Python 工具链（别再用古老方案折腾环境了）

过去新手最容易被 `pip`、系统 Python 和环境冲突劝退，现在一套工具直接解决：
- **环境与依赖管理**：强烈推荐直接上手 **[uv](https://docs.astral.sh/uv/)**（极速管理 Python 版本、虚拟环境与 `pyproject.toml` 锁文件，替代老旧的 `pip + venv + poetry` 组合）；
- **格式化与静态检查**：**[Ruff](https://docs.astral.sh/ruff/)** 一站式完成 Lint 和代码格式化，配合 `mypy` / `pyright` 做类型检查；
- **测试**：统一使用 **Pytest** 编写单元测试与参数化测试。

### 4. 标准库、异步并发与应用方向

- 善用标准库：`pathlib`（比 `os.path` 好用得多）、`json`、`re`、`logging`、`collections`、`itertools`；
- 理解 I/O 密集型用 `asyncio` / 多线程，CPU 密集型因 GIL（全局解释器锁）需要多进程或 C/Rust 扩展（如 NumPy）；
- 根据主线切入生态：Web 后端选 **FastAPI** / Django，AI 与数据选 **NumPy / Pandas / PyTorch**，工具脚本选 **Typer / Rich**。

<LumNote>

在项目里永远不要直接 `pip install` 到全局系统环境！养成每个项目用 `uv init` + `uv add` 隔离依赖的习惯，你将来部署到服务器时会感谢自己。

</LumNote>

## 实践练习建议

1. **命令行小工具**：用 `pathlib` + `Typer` 写一个自动按文件类型/日期整理下载目录，或批量转换图片/Markdown 的 CLI 工具，并配齐 Pytest 测试。
2. **异步采集与 API 服务**：用 `httpx`（异步）+ `FastAPI` + `Pydantic` 写一个带数据校验、日志与 Docker 镜像的小型聚合服务。

## 精选资源

- [Python 官方中文教程](https://docs.python.org/zh-cn/3/tutorial/)
- [uv 官方文档](https://docs.astral.sh/uv/) — 现代 Python 必学的包与环境管理器
- [《流畅的 Python（Fluent Python）》](/resources/books) — 进阶写地道 Pythonic 代码的殿堂级书籍
- [FastAPI 官方中文文档](https://fastapi.tiangolo.com/zh/)
