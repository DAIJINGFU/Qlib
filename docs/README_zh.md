[![Python Versions](https://img.shields.io/pypi/pyversions/pyqlib.svg?logo=python&logoColor=white)](https://pypi.org/project/pyqlib/#files)
[![Platform](https://img.shields.io/badge/platform-linux%20%7C%20windows%20%7C%20macos-lightgrey)](https://pypi.org/project/pyqlib/#files)
[![PypI Versions](https://img.shields.io/pypi/v/pyqlib)](https://pypi.org/project/pyqlib/#history)
[![Upload Python Package](https://github.com/microsoft/qlib/workflows/Upload%20Python%20Package/badge.svg)](https://pypi.org/project/pyqlib/)
[![Github Actions Test Status](https://github.com/microsoft/qlib/workflows/Test/badge.svg?branch=main)](https://github.com/microsoft/qlib/actions)
[![Documentation Status](https://readthedocs.org/projects/qlib/badge/?version=latest)](https://qlib.readthedocs.io/en/latest/?badge=latest)
[![License](https://img.shields.io/pypi/l/pyqlib)](LICENSE)
[![Join the chat at https://gitter.im/Microsoft/qlib](https://badges.gitter.im/Microsoft/qlib.svg)](https://gitter.im/Microsoft/qlib?utm_source=badge&utm_medium=badge&utm_campaign=pr-badge&utm_content=badge)

## :newspaper: **新品速递** &nbsp; :sparkling_heart:

近期发布的功能

### 介绍 <a href="https://github.com/microsoft/RD-Agent"><img src="docs/_static/img/rdagent_logo.png" alt="RD_Agent" style="height: 2em"></a>：面向工业级数据驱动研发的 LLM 自主演进代理

我们正式发布 **RD-Agent**📢。它是一套强大的工具，能够在量化投资研发中实现自动化因子挖掘与模型优化。

RD-Agent 已在 [GitHub](https://github.com/microsoft/RD-Agent) 开源，欢迎为它点亮一颗星 🌟！

想了解详情，请访问我们的 [♾️ 演示页面](https://rdagent.azurewebsites.net/)。页面中提供了英文与中文的演示视频，可帮助你快速理解 RD-Agent 的应用场景与使用方式。

我们为你准备了多个演示视频：
| 场景 | 演示视频 (English) | 演示视频 (中文) |
| -- | ------ | ------ |
| 量化因子挖掘 | [链接](https://rdagent.azurewebsites.net/factor_loop?lang=en) | [链接](https://rdagent.azurewebsites.net/factor_loop?lang=zh) |
| 报告驱动的量化因子挖掘 | [链接](https://rdagent.azurewebsites.net/report_factor?lang=en) | [链接](https://rdagent.azurewebsites.net/report_factor?lang=zh) |
| 量化模型优化 | [链接](https://rdagent.azurewebsites.net/model_loop?lang=en) | [链接](https://rdagent.azurewebsites.net/model_loop?lang=zh) |

- 📃**论文**：[R&D-Agent-Quant: A Multi-Agent Framework for Data-Centric Factors and Model Joint Optimization](https://arxiv.org/abs/2505.15155)
- 👾**代码**：https://github.com/microsoft/RD-Agent/

```BibTeX
@misc{li2025rdagentquant,
    title={R\&D-Agent-Quant: A Multi-Agent Framework for Data-Centric Factors and Model Joint Optimization},
    author={Yuante Li and Xu Yang and Xiao Yang and Minrui Xu and Xisen Wang and Weiqing Liu and Jiang Bian},
    year={2025},
    eprint={2505.15155},
    archivePrefix={arXiv},
    primaryClass={cs.AI}
}
```

![image](https://github.com/user-attachments/assets/3198bc10-47ba-4ee0-8a8e-46d5ce44f45d)

---

| 功能                                                                                | 状态                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [R&D-Agent-Quant](https://arxiv.org/abs/2505.15155) 发布                            | 将 R&D-Agent 应用于 Qlib，支持量化交易                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 用于端到端学习的 BPQP                                                               | 📈 即将推出！([审核中](https://github.com/microsoft/qlib/pull/1863))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 🔥LLM 驱动的自动量化工厂 🔥                                                         | 🚀 已于 2024-08-08 在 [♾️RD-Agent](https://github.com/microsoft/RD-Agent) 发布                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| KRNN 与 Sandwich 模型                                                               | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/1414/)（2023-05-26）                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 发布 Qlib v0.9.0                                                                    | :octocat: [已发布](https://github.com/microsoft/qlib/releases/tag/v0.9.0)（2022-12-09）                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 强化学习框架                                                                        | :hammer: :chart_with_upwards_trend: 已发布（2022-11-10）。[#1332](https://github.com/microsoft/qlib/pull/1332)、[#1322](https://github.com/microsoft/qlib/pull/1322)、[#1316](https://github.com/microsoft/qlib/pull/1316)、[#1299](https://github.com/microsoft/qlib/pull/1299)、[#1263](https://github.com/microsoft/qlib/pull/1263)、[#1244](https://github.com/microsoft/qlib/pull/1244)、[#1169](https://github.com/microsoft/qlib/pull/1169)、[#1125](https://github.com/microsoft/qlib/pull/1125)、[#1076](https://github.com/microsoft/qlib/pull/1076) |
| HIST 和 IGMTF 模型                                                                  | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/1040)（2022-04-10）                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Qlib [Notebook 教程](https://github.com/microsoft/qlib/tree/main/examples/tutorial) | 📖 [已发布](https://github.com/microsoft/qlib/pull/1037)（2022-04-07）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Ibovespa 指数数据                                                                   | :rice: [已发布](https://github.com/microsoft/qlib/pull/990)（2022-04-06）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 点时数据库                                                                          | :hammer: [已发布](https://github.com/microsoft/qlib/pull/343)（2022-03-10）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Arctic Provider 后端与订单簿数据示例                                                | :hammer: [已发布](https://github.com/microsoft/qlib/pull/744)（2022-01-17）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 基于元学习的框架 & DDG-DA                                                           | :chart_with_upwards_trend: :hammer: [已发布](https://github.com/microsoft/qlib/pull/743)（2022-01-10）                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 基于规划的投资组合优化                                                              | :hammer: [已发布](https://github.com/microsoft/qlib/pull/754)（2021-12-28）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 发布 Qlib v0.8.0                                                                    | :octocat: [已发布](https://github.com/microsoft/qlib/releases/tag/v0.8.0)（2021-12-08）                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ADD 模型                                                                            | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/704)（2021-11-22）                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ADARNN 模型                                                                         | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/689)（2021-11-14）                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| TCN 模型                                                                            | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/668)（2021-11-04）                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 嵌套决策框架                                                                        | :hammer: [已发布](https://github.com/microsoft/qlib/pull/438)（2021-10-01）。可参考 [示例](https://github.com/microsoft/qlib/blob/main/examples/nested_decision_execution/workflow.py) 与 [文档](https://qlib.readthedocs.io/en/latest/component/highfreq.html)                                                                                                                                                                                                                                                                                                |
| Temporal Routing Adaptor (TRA)                                                      | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/531)（2021-07-30）                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Transformer & Localformer                                                           | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/508)（2021-07-22）                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 发布 Qlib v0.7.0                                                                    | :octocat: [已发布](https://github.com/microsoft/qlib/releases/tag/v0.7.0)（2021-07-12）                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| TCTS 模型                                                                           | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/491)（2021-07-01）                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 在线服务与自动模型滚动                                                              | :hammer: [已发布](https://github.com/microsoft/qlib/pull/290)（2021-05-17）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| DoubleEnsemble 模型                                                                 | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/286)（2021-03-02）                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 高频数据处理示例                                                                    | :hammer: [已发布](https://github.com/microsoft/qlib/pull/257)（2021-02-05）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 高频交易示例                                                                        | :chart_with_upwards_trend: [部分代码发布](https://github.com/microsoft/qlib/pull/227)（2021-01-28）                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 高频数据（1min）                                                                    | :rice: [已发布](https://github.com/microsoft/qlib/pull/221)（2021-01-27）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Tabnet 模型                                                                         | :chart_with_upwards_trend: [已发布](https://github.com/microsoft/qlib/pull/205)（2021-01-22）                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

2021 年之前发布的功能未在此列出。

<p align="center">
  <img src="docs/_static/img/logo/1.png" />
</p>

Qlib 是一款开源的、面向 AI 的量化投资平台，旨在挖掘潜力、赋能研究、创造价值。平台通过 AI 技术贯穿量化投资的各个环节，从想法验证到投产落地。Qlib 支持多种机器学习建模范式，包括监督学习、市场动态建模以及强化学习。

越来越多的前沿量化研究工作/论文会在 Qlib 中发布，共同攻克量化投资中的关键问题。例如：1）利用监督学习从丰富且异构的金融数据中挖掘市场的复杂非线性模式；2）用自适应概念漂移技术对金融市场的动态性建模；3）运用强化学习模拟连续投资决策，帮助投资者优化交易策略。

Qlib 含括完整的机器学习流水线：从数据处理、模型训练、回测评估，到量化投资的全链路环节：阿尔法挖掘、风险建模、资产组合优化、订单执行。更多内容可参考我们的论文 ["Qlib: An AI-oriented Quantitative Investment Platform"](https://arxiv.org/abs/2009.11189)。

<table>
  <tbody>
    <tr>
      <th>框架、教程、数据与 DevOps</th>
      <th>量化研究中的核心挑战与解决方案</th>
    </tr>
    <tr>
      <td>
        <li><a href="#plans"><strong>规划</strong></a></li>
        <li><a href="#framework-of-qlib">Qlib 框架</a></li>
        <li><a href="#quick-start">快速入门</a></li>
          <ul dir="auto">
            <li type="circle"><a href="#installation">安装</a> </li>
            <li type="circle"><a href="#data-preparation">数据准备</a></li>
            <li type="circle"><a href="#auto-quant-research-workflow">自动化量化研究流程</a></li>
            <li type="circle"><a href="#building-customized-quant-research-workflow-by-code">通过代码自建定制化量化流程</a></li></ul>
        <li><a href="#quant-dataset-zoo"><strong>量化数据集 Zoo</strong></a></li>
        <li><a href="#learning-framework">学习框架</a></li>
        <li><a href="#more-about-qlib">更多 Qlib 相关信息</a></li>
        <li><a href="#offline-mode-and-online-mode">离线模式与在线模式</a>
        <ul>
          <li type="circle"><a href="#performance-of-qlib-data-server">Qlib 数据服务器性能</a></li></ul>
        <li><a href="#related-reports">相关报告</a></li>
        <li><a href="#contact-us">联系我们</a></li>
        <li><a href="#contributing">贡献指南</a></li>
      </td>
      <td valign="baseline">
        <li><a href="#main-challenges--solutions-in-quant-research">量化研究的主要挑战与解决方案</a>
          <ul>
            <li type="circle"><a href="#forecasting-finding-valuable-signalspatterns">预测：寻找有价值的信号/模式</a>
              <ul>
                <li type="disc"><a href="#quant-model-paper-zoo"><strong>量化模型（论文）Zoo</strong></a>
                  <ul>
                    <li type="circle"><a href="#run-a-single-model">运行单个模型</a></li>
                    <li type="circle"><a href="#run-multiple-models">运行多个模型</a></li>
                  </ul>
                </li>
              </ul>
            </li>
          <li type="circle"><a href="#adapting-to-market-dynamics">适应市场动态</a></li>
          <li type="circle"><a href="#reinforcement-learning-modeling-continuous-decisions">强化学习：建模连续决策</a></li>
          </ul>
        </li>
      </td>
    </tr>
  </tbody>
</table>

# Plans

按照预计发布时间排序的新特性，我们十分重视你对这些规划功能的反馈。

<!-- | Feature                        | Status      | -->
<!-- | --                      | ------    | -->

# Framework of Qlib

<div style="align: center">
<img src="docs/_static/img/framework-abstract.jpg" />
</div>

上图展示了 Qlib 的高层框架（如果想进一步了解 Qlib 的详细设计，可查阅 [详细框架](https://qlib.readthedocs.io/en/latest/introduction/introduction.html#framework)）。
各组件之间是松耦合的，每个组件都可以独立使用。

Qlib 提供了强大的基础设施支撑量化研究。[数据](https://qlib.readthedocs.io/en/latest/component/data.html) 始终是核心。我们设计了强大的学习框架，支持多种学习范式（例如 [强化学习](https://qlib.readthedocs.io/en/latest/component/rl.html)、[监督学习](https://qlib.readthedocs.io/en/latest/component/workflow.html#model-section)）以及不同层级的模式（例如 [市场动态建模](https://qlib.readthedocs.io/en/latest/component/meta.html)）。
通过市场建模，[交易策略](https://qlib.readthedocs.io/en/latest/component/strategy.html) 会生成交易决策并执行。多个交易策略与执行器可以[嵌套协同优化并运行](https://qlib.readthedocs.io/en/latest/component/highfreq.html)，覆盖不同层次或粒度。最后，我们会提供全面的[分析](https://qlib.readthedocs.io/en/latest/component/report.html)，并支持在低成本环境中将模型[上线服务](https://qlib.readthedocs.io/en/latest/component/online.html)。

# Quick Start

本快速入门指南旨在说明：

1. 使用 _Qlib_ 非常容易构建完整的量化研究流程并验证你的想法。
2. 即便使用 _公开数据_ 与 _简单模型_，机器学习技术在实际量化投资中也**表现出色**。

这里有一个[快速演示](https://terminalizer.com/view/3f24561a4470) 展示了如何安装 `Qlib` 并使用 `qrun` 运行 LightGBM。**但请注意**，务必先按照 [数据准备](#data-preparation) 中的说明准备数据。

## Installation

下表列出了 `Qlib` 支持的 Python 版本：
| | pip 安装 | 源码安装 | 绘图支持 |
| ------------- |:---------------------:|:--------------------:|:------------------:|
| Python 3.8 | :heavy_check_mark: | :heavy_check_mark: | :heavy_check_mark: |
| Python 3.9 | :heavy_check_mark: | :heavy_check_mark: | :heavy_check_mark: |
| Python 3.10 | :heavy_check_mark: | :heavy_check_mark: | :heavy_check_mark: |
| Python 3.11 | :heavy_check_mark: | :heavy_check_mark: | :heavy_check_mark: |
| Python 3.12 | :heavy_check_mark: | :heavy_check_mark: | :heavy_check_mark: |

**说明**：

1. 建议使用 **Conda** 管理 Python 环境。在某些情况下，如果不在 `conda` 环境中安装，可能会缺少头文件，导致部分包安装失败。
2. 请注意，在 Python 3.6 中安装 cython 后再通过源码安装 `Qlib` 会出现报错。如果你机器上的 Python 版本是 3.6，建议**升级**到 3.8 或更高版本，或直接使用 `conda` 提供的 Python 安装 `Qlib`。

### 使用 pip 安装

用户可以通过如下命令快速安装 `Qlib`：

```bash
  pip install pyqlib
```

**提示**：pip 会安装最新的稳定版 qlib。但 qlib 的 main 分支在持续活跃开发。如果想体验主分支中的最新脚本或功能，请参考下述方式安装。

### 从源码安装

用户也可以通过源码安装最新的开发版 `Qlib`，步骤如下：

- 安装源码前需要先准备一些依赖：

  ```bash
  pip install numpy
  pip install --upgrade cython
  ```

- 克隆仓库并安装 `Qlib`：
  ```bash
  git clone https://github.com/microsoft/qlib.git && cd qlib
  pip install .  # 建议开发者使用 `pip install -e .[dev]`。详见 docs/developer/code_standard_and_dev_guide.rst
  ```

**小贴士**：如果安装 `Qlib` 或运行示例失败，可以对照 [CI workflow](.github/workflows/test_qlib_from_source.yml) 检查自己的操作步骤。

**Mac 用户提示**：在搭载 M1 的 Mac 上构建 LightGBM 的 wheel 可能报错，原因是缺少 OpenMP 依赖。解决办法：先运行 `brew install libomp` 安装 openmp，再执行 `pip install .` 即可成功构建。

## Data Preparation

❗ 由于更严格的数据安全政策，官方数据集暂时停用。你可以尝试社区贡献的数据源：[下载链接](https://github.com/chenditc/investment_data/releases)。
以下示例展示如何下载最新数据：

```bash
wget https://github.com/chenditc/investment_data/releases/latest/download/qlib_bin.tar.gz
mkdir -p ~/.qlib/qlib_data/cn_data
tar -zxvf qlib_bin.tar.gz -C ~/.qlib/qlib_data/cn_data --strip-components=1
rm -f qlib_bin.tar.gz
```

官方数据集将在不久后恢复。

---

通过运行下列代码即可加载并准备数据：

### 使用模块获取

```bash
# 获取日频数据
python -m qlib.cli.data qlib_data --target_dir ~/.qlib/qlib_data/cn_data --region cn

# 获取 1 分钟数据
python -m qlib.cli.data qlib_data --target_dir ~/.qlib/qlib_data/cn_data_1min --region cn --interval 1min

```

### 通过脚本获取

```bash
# 获取日频数据
python scripts/get_data.py qlib_data --target_dir ~/.qlib/qlib_data/cn_data --region cn

# 获取 1 分钟数据
python scripts/get_data.py qlib_data --target_dir ~/.qlib/qlib_data/cn_data_1min --region cn --interval 1min

```

该数据集基于 [爬虫脚本](scripts/data_collector/) 收集的公开数据构建，相关脚本已在同一仓库中开源。
用户可以利用这些脚本自建数据集。[数据集说明](https://github.com/microsoft/qlib/tree/main/scripts/data_collector#description-of-dataset)

_请特别**注意**：数据来自 [Yahoo Finance](https://finance.yahoo.com/lookup)，数据质量可能不完美。如果你拥有高质量的数据源，建议准备自己的数据。详细说明请参考[相关文档](https://qlib.readthedocs.io/en/latest/component/data.html#converting-csv-format-into-qlib-format)。_

### 每日频数据的自动更新（来源：Yahoo Finance）

> 如果只想在历史数据上验证模型和策略，此步骤*可选*。
>
> 建议用户先手动更新一次数据（例如 --trading_date 2021-05-25），然后再设置自动更新。
>
> **注意**：无法在 Qlib 提供的离线数据（为减小体积删除了部分字段）基础上增量更新。用户需要使用 [yahoo collector](https://github.com/microsoft/qlib/tree/main/scripts/data_collector/yahoo#automatic-update-of-daily-frequency-datafrom-yahoo-finance) 从头下载 Yahoo 数据，然后再进行增量更新。
>
> 更多信息请参阅：[yahoo collector](https://github.com/microsoft/qlib/tree/main/scripts/data_collector/yahoo#automatic-update-of-daily-frequency-datafrom-yahoo-finance)

- 每个交易日自动将数据更新至 "qlib" 目录（Linux）

  - 使用 _crontab_：`crontab -e`
  - 设置定时任务：

    ```
    * * * * 1-5 python <script path> update_data_to_bin --qlib_data_1d_dir <user data dir>
    ```

    - **script path**：_scripts/data_collector/yahoo/collector.py_

- 手动更新数据
  ```
  python scripts/data_collector/yahoo/collector.py update_data_to_bin --qlib_data_1d_dir <user data dir> --trading_date <start date> --end_date <end date>
  ```
  - _trading_date_：起始交易日
  - _end_date_：终止交易日（不包含）

### 检查数据健康度

- 我们提供了检查数据健康度的脚本，可通过以下命令检测数据是否健康。
  ```
  python scripts/check_data_health.py check_data --qlib_dir ~/.qlib/qlib_data/cn_data
  ```
- 当然，你也可以添加一些参数来调整检测结果，例如：
  ```
  python scripts/check_data_health.py check_data --qlib_dir ~/.qlib/qlib_data/cn_data --missing_data_num 30055 --large_step_threshold_volume 94485 --large_step_threshold_price 20
  ```
- 如果想了解更多关于 `check_data_health` 的信息，请参阅[相关文档](https://qlib.readthedocs.io/en/latest/component/data.html#checking-the-health-of-the-data)。

<!--
- 运行初始化代码并获取股票数据：

  ```python
  import qlib
  from qlib.data import D
  from qlib.constant import REG_CN

  # 初始化
  mount_path = "~/.qlib/qlib_data/cn_data"  # target_dir
  qlib.init(mount_path=mount_path, region=REG_CN)

  # 使用 Qlib 获取股票数据
  # 在指定时间范围和频率下加载交易日历
  print(D.calendar(start_time='2010-01-01', end_time='2017-12-31', freq='day')[:2])

  # 将市场名称解析为股票池配置
  instruments = D.instruments('csi500')
  print(D.list_instruments(instruments=instruments, start_time='2010-01-01', end_time='2017-12-31', as_list=True)[:6])

  # 在给定时间范围内加载指定标的的特征
  instruments = ['SH600000']
  fields = ['$close', '$volume', 'Ref($close, 1)', 'Mean($close, 3)', '$high-$low']
  print(D.features(instruments, fields, start_time='2010-01-01', end_time='2017-12-31', freq='day').head())
  ```
 -->

## Docker 镜像

1. 从 Docker Hub 仓库拉取镜像
   ```bash
   docker pull pyqlib/qlib_image_stable:stable
   ```
2. 启动新的 Docker 容器
   ```bash
   docker run -it --name <container name> -v <Mounted local directory>:/app pyqlib/qlib_image_stable:stable
   ```
3. 进入 Docker 环境后即可运行 qlib 脚本。例如：
   ```bash
   >>> python scripts/get_data.py qlib_data --name qlib_data_simple --target_dir ~/.qlib/qlib_data/cn_data --interval 1d --region cn
   >>> python qlib/cli/run.py examples/benchmarks/LightGBM/workflow_config_lightgbm_Alpha158.yaml
   ```
4. 退出容器
   ```bash
   >>> exit
   ```
5. 重启容器
   ```bash
   docker start -i -a <container name>
   ```
6. 停止容器
   ```bash
   docker stop <container name>
   ```
7. 删除容器
   ```bash
   docker rm <container name>
   ```
8. 想了解更多信息，请查阅[文档](https://qlib.readthedocs.io/en/latest/developer/how_to_build_image.html)。

## Auto Quant Research Workflow

Qlib 提供 `qrun` 工具来自动执行整个工作流（包含构建数据集、训练模型、回测与评估）。你可以按照以下步骤启动自动量化研究流程，并进行图形化报告分析：

1. 量化研究工作流：使用 LightGBM 工作流配置运行 `qrun`（配置文件为 [workflow_config_lightgbm_Alpha158.yaml](examples/benchmarks/LightGBM/workflow_config_lightgbm_Alpha158.yaml)）：

   ```bash
     cd examples  # 避免在包含 `qlib` 的目录下运行程序
     qrun benchmarks/LightGBM/workflow_config_lightgbm_Alpha158.yaml
   ```

   如果需要在调试模式下使用 `qrun`，请运行以下命令：

   ```bash
   python -m pdb qlib/cli/run.py examples/benchmarks/LightGBM/workflow_config_lightgbm_Alpha158.yaml
   ```

   `qrun` 的输出如下所示，更多解释请参阅[文档](https://qlib.readthedocs.io/en/latest/component/strategy.html#result)。

   ```bash

   'The following are analysis results of the excess return without cost.'
                          risk
   mean               0.000708
   std                0.005626
   annualized_return  0.178316
   information_ratio  1.996555
   max_drawdown      -0.081806
   'The following are analysis results of the excess return with cost.'
                          risk
   mean               0.000512
   std                0.005626
   annualized_return  0.128982
   information_ratio  1.444287
   max_drawdown      -0.091078
   ```

   关于 `qrun` 和 [workflow](https://qlib.readthedocs.io/en/latest/component/workflow.html) 的详细文档请参考链接。

2. 图形化报告分析：首先运行 `python -m pip install .[analysis]` 安装所需依赖。然后使用 `jupyter notebook` 打开 `examples/workflow_by_code.ipynb`，即可查看图形化报告。

   - 预测信号（模型预测）分析

     - 分组累计收益
       ![Cumulative Return](https://github.com/microsoft/qlib/blob/main/docs/_static/img/analysis/analysis_model_cumulative_return.png)
     - 收益分布
       ![long_short](https://github.com/microsoft/qlib/blob/main/docs/_static/img/analysis/analysis_model_long_short.png)
     - 信息系数（IC）
       ![Information Coefficient](https://github.com/microsoft/qlib/blob/main/docs/_static/img/analysis/analysis_model_IC.png)
       ![Monthly IC](https://github.com/microsoft/qlib/blob/main/docs/_static/img/analysis/analysis_model_monthly_IC.png)
       ![IC](https://github.com/microsoft/qlib/blob/main/docs/_static/img/analysis/analysis_model_NDQ.png)
     - 预测信号（模型预测）的自相关
       ![Auto Correlation](https://github.com/microsoft/qlib/blob/main/docs/_static/img/analysis/analysis_model_auto_correlation.png)

   - 组合分析
     - 回测收益
     ![Report](https://github.com/microsoft/qlib/blob/main/docs/_static/img/analysis/report.png)
     <!--
     - Score IC
       ![Score IC](docs/_static/img/score_ic.png)
     - Cumulative Return
       ![Cumulative Return](docs/_static/img/cumulative_return.png)
     - Risk Analysis
       ![Risk Analysis](docs/_static/img/risk_analysis.png)
     - Rank Label
       ![Rank Label](docs/_static/img/rank_label.png)
       -->
   - 上述结果的[指标说明](https://qlib.readthedocs.io/en/latest/component/report.html)

## Building Customized Quant Research Workflow by Code

自动化工作流可能无法满足所有量化研究者的需求。为支持灵活的量化研究流程，Qlib 也提供了模块化接口，便于研究者通过代码自行搭建工作流。[这里](examples/workflow_by_code.ipynb) 提供了一个基于代码的定制化量化研究流程示例。

# Main Challenges & Solutions in Quant Research

量化投资是一个非常特殊的场景，需要解决诸多关键挑战。
目前 Qlib 已经为其中一些挑战提供了解决方案。

## Forecasting: Finding Valuable Signals/Patterns

准确预测股价趋势是构建盈利组合的关键环节。
然而金融市场中的海量数据格式多样，给预测模型的构建带来了极大挑战。

越来越多聚焦于构建预测模型、从复杂金融数据中挖掘有价值信号/模式的前沿量化研究工作/论文已在 `Qlib` 中发布。

### [Quant Model (Paper) Zoo](examples/benchmarks)

以下列出了基于 `Qlib` 构建的模型：

- [基于 XGBoost 的 GBDT (Tianqi Chen 等, KDD 2016)](examples/benchmarks/XGBoost/)
- [基于 LightGBM 的 GBDT (Guolin Ke 等, NIPS 2017)](examples/benchmarks/LightGBM/)
- [基于 Catboost 的 GBDT (Liudmila Prokhorenkova 等, NIPS 2018)](examples/benchmarks/CatBoost/)
- [基于 PyTorch 的 MLP](examples/benchmarks/MLP/)
- [基于 PyTorch 的 LSTM (Sepp Hochreiter 等, Neural computation 1997)](examples/benchmarks/LSTM/)
- [基于 PyTorch 的 GRU (Kyunghyun Cho 等, 2014)](examples/benchmarks/GRU/)
- [基于 PyTorch 的 ALSTM (Yao Qin 等, IJCAI 2017)](examples/benchmarks/ALSTM)
- [基于 PyTorch 的 GATs (Petar Velickovic 等, 2017)](examples/benchmarks/GATs/)
- [基于 PyTorch 的 SFM (Liheng Zhang 等, KDD 2017)](examples/benchmarks/SFM/)
- [基于 TensorFlow 的 TFT (Bryan Lim 等, International Journal of Forecasting 2019)](examples/benchmarks/TFT/)
- [基于 PyTorch 的 TabNet (Sercan O. Arik 等, AAAI 2019)](examples/benchmarks/TabNet/)
- [基于 LightGBM 的 DoubleEnsemble (Chuheng Zhang 等, ICDM 2020)](examples/benchmarks/DoubleEnsemble/)
- [基于 PyTorch 的 TCTS (Xueqing Wu 等, ICML 2021)](examples/benchmarks/TCTS/)
- [基于 PyTorch 的 Transformer (Ashish Vaswani 等, NeurIPS 2017)](examples/benchmarks/Transformer/)
- [基于 PyTorch 的 Localformer (Juyong Jiang 等)](examples/benchmarks/Localformer/)
- [基于 PyTorch 的 TRA (Hengxu Dong 等, KDD 2021)](examples/benchmarks/TRA/)
- [基于 PyTorch 的 TCN (Shaojie Bai 等, 2018)](examples/benchmarks/TCN/)
- [基于 PyTorch 的 ADARNN (YunTao Du 等, 2021)](examples/benchmarks/ADARNN/)
- [基于 PyTorch 的 ADD (Hongshun Tang 等, 2020)](examples/benchmarks/ADD/)
- [基于 PyTorch 的 IGMTF (Wentao Xu 等, 2021)](examples/benchmarks/IGMTF/)
- [基于 PyTorch 的 HIST (Wentao Xu 等, 2021)](examples/benchmarks/HIST/)
- [基于 PyTorch 的 KRNN](examples/benchmarks/KRNN/)
- [基于 PyTorch 的 Sandwich](examples/benchmarks/Sandwich/)

欢迎通过 PR 提交新的量化模型。

各模型在 `Alpha158` 与 `Alpha360` 数据集上的表现可在[这里](examples/benchmarks/README.md)查询。

### Run a single model

上述所有模型都可以用 `Qlib` 运行。你可以在 [benchmarks](examples/benchmarks) 目录中找到我们提供的配置文件和模型细节，更多信息可参考各模型文件。

`Qlib` 提供三种运行单模型的方式，可根据实际情况选择：

- 使用前文提到的 `qrun` 工具，基于配置文件执行模型工作流。
- 基于 `examples` 目录中的 [workflow_by_code.py](examples/workflow_by_code.py) 编写 `workflow_by_code` 脚本。
- 使用 `examples` 目录下的脚本 [`run_all_model.py`](examples/run_all_model.py) 运行模型。例如：`python run_all_model.py run --models=lightgbm`。`--models` 参数可指定上面列出的任意模型（可在 [benchmarks](examples/benchmarks/) 中查到列表）。更多用法请阅读该脚本的 [docstring](examples/run_all_model.py)。
  - **注意**：不同基线模型所需的环境依赖不同，请确保你的 Python 版本满足要求（例如，TFT 因依赖 `tensorflow==1.15.0`，仅支持 Python 3.6~3.7）。

### Run multiple models

`Qlib` 还提供了脚本 [`run_all_model.py`](examples/run_all_model.py)，可多次迭代运行多个模型。（**注意**：该脚本目前仅支持 _Linux_。其他操作系统将来会支持。另外，它暂不支持同一模型的并行多次运行，未来版本会修复。）

脚本会为每个模型创建独立的虚拟环境，并在训练结束后删除环境。因此，最终只会保留实验结果，如 `IC` 与 `backtest` 输出。

以下示例展示如何运行全部模型 10 次：

```python
python run_all_model.py run 10
```

脚本也提供一次性运行指定模型的接口，更多用法请参阅 [docstring](examples/run_all_model.py)。

### Break change

在 `pandas` 中，`group_key` 是 `groupby` 方法的一个参数。从 `pandas` 1.5 升级到 2.0 后，`group_key` 的默认值从 “无默认值” 变为 `True`，这会导致 qlib 运行时报错。因此我们将 `group_key=False`。但这并不能保证以下程序可正常运行：

- qlib\examples\rl_order_execution\scripts\gen_training_orders.py
- qlib\examples\benchmarks\TRA\src\dataset.MTSDatasetH.py
- qlib\examples\benchmarks\TFT\tft.py

## [Adapting to Market Dynamics](examples/benchmarks_dynamic)

由于金融市场环境具有非平稳性，数据分布在不同时间段可能发生变化，使得基于训练数据构建的模型在后续测试数据上性能下降。
因此，针对市场动态调整预测模型/策略对其表现至关重要。

以下是基于 `Qlib` 构建的应对方案：

- [滚动再训练](examples/benchmarks_dynamic/baseline/)
- [基于 PyTorch 的 DDG-DA (Wendi 等, AAAI 2022)](examples/benchmarks_dynamic/DDG-DA/)

## Reinforcement Learning: modeling continuous decisions

Qlib 现已支持强化学习，可用于建模连续的投资决策。这一能力通过与环境交互、最大化累计收益，帮助投资者优化交易策略。

以下按场景列出了基于 `Qlib` 的强化学习方案。

### [RL for order execution](examples/rl_order_execution)

[这里](https://qlib.readthedocs.io/en/latest/component/rl/overall.html#order-execution) 是该场景的简介。所有方法的对比结果见 [这里](examples/rl_order_execution)。

- [TWAP](examples/rl_order_execution/exp_configs/backtest_twap.yml)
- [PPO: "An End-to-End Optimal Trade Execution Framework based on Proximal Policy Optimization", IJCAI 2020](examples/rl_order_execution/exp_configs/backtest_ppo.yml)
- [OPDS: "Universal Trading for Order Execution with Oracle Policy Distillation", AAAI 2021](examples/rl_order_execution/exp_configs/backtest_opds.yml)

# Quant Dataset Zoo

数据集在量化研究中举足轻重。以下是基于 `Qlib` 构建的数据集列表：

| 数据集                                     | 美股市场 | A 股市场 |
| ------------------------------------------ | -------- | -------- |
| [Alpha360](./qlib/contrib/data/handler.py) | √        | √        |
| [Alpha158](./qlib/contrib/data/handler.py) | √        | √        |

这里有一个使用 `Qlib` 构建数据集的[教程](https://qlib.readthedocs.io/en/latest/advanced/alpha.html)。
欢迎通过 PR 提交新的量化数据集。

# Learning Framework

Qlib 高度可定制，其中大量组件是可学习的。
这些可学习组件包括 `Forecast Model` 与 `Trading Agent`。它们基于 `Learning Framework` 层进行训练，再应用于 `Workflow` 层中的多种场景。
学习框架同样会调用 `Workflow` 层（例如共享 `Information Extractor`、基于 `Execution Env` 创建环境）。

按学习范式可分为强化学习与监督学习：

- 关于监督学习的详细文档请见[这里](https://qlib.readthedocs.io/en/latest/component/model.html)。
- 关于强化学习的详细文档请见[这里](https://qlib.readthedocs.io/en/latest/component/rl.html)。Qlib 的强化学习框架利用 `Workflow` 层中的 `Execution Env` 创建环境，也支持 `NestedExecutor`。这让用户可以同时优化不同层级的策略/模型/智能体（例如为特定资产组合管理策略优化订单执行策略）。

# More About Qlib

如果想快速了解 qlib 最常用的组件，可以尝试 [examples/tutorial/](examples/tutorial/) 目录下的 notebooks。

详细文档位于 [docs](docs/) 目录。
构建 HTML 版本文档需要安装 [Sphinx](http://www.sphinx-doc.org) 和 readthedocs 主题。

```bash
cd docs/
conda install sphinx sphinx_rtd_theme -y
# 或者使用 pip 安装
# pip install sphinx sphinx_rtd_theme
make html
```

你也可以直接在线查看[最新文档](http://qlib.readthedocs.io/)。

Qlib 正在持续活跃开发中。我们的规划在路线图中，可在 [GitHub 项目](https://github.com/microsoft/qlib/projects/1) 查看。

# Offline Mode and Online Mode

Qlib 的数据服务器既可以部署为 `离线` 模式，也可以部署为 `在线` 模式。默认采用离线模式。

在 `离线` 模式下，数据部署在本地。

在 `在线` 模式下，数据部署为共享数据服务。数据及其缓存将被所有客户端共享，这可以通过更高的缓存命中率提升数据检索性能，并减少磁盘占用。在线模式的文档可参考 [Qlib-Server](https://qlib-server.readthedocs.io/)。你可以使用 [基于 Azure CLI 的脚本](https://qlib-server.readthedocs.io/en/latest/build.html#one-click-deployment-in-azure) 自动部署在线模式。在线数据服务器的源码位于 [Qlib-Server 仓库](https://github.com/microsoft/qlib-server)。

## Performance of Qlib Data Server

对于 AI 等数据驱动方法而言，数据处理性能非常关键。作为面向 AI 的平台，Qlib 提供了数据存储与处理方案。为展示 Qlib 数据服务器的性能，我们将其与其他数据存储方案进行了对比。

我们通过同一任务评估各存储方案性能：从 2007 至 2020 年的股票市场日线 OHLCV 数据（包含 800 只股票）构建一个 14 个特征/因子的 数据集。该任务涉及数据查询与处理。

|                     | HDF5      | MySQL     | MongoDB   | InfluxDB  | Qlib -E -D | Qlib +E -D  | Qlib +E +D  |
| ------------------- | --------- | --------- | --------- | --------- | ---------- | ----------- | ----------- |
| 总耗时 (1CPU) (秒)  | 184.4±3.7 | 365.3±7.5 | 253.6±6.7 | 368.2±3.6 | 147.0±8.8  | 47.6±1.0    | **7.4±0.3** |
| 总耗时 (64CPU) (秒) |           |           |           |           | 8.8±0.6    | **4.2±0.2** |             |

- `+(-)E` 表示启用（禁用）`ExpressionCache`
- `+(-)D` 表示启用（禁用）`DatasetCache`

多数通用型数据库加载数据耗时较长。我们考察底层实现后发现，这些方案中的数据需要经过大量接口及不必要的格式转换，导致显著开销。
Qlib 将数据以紧凑格式存储，更利于组合成数组进行科学计算。

# Related Reports

- [Guide To Qlib: Microsoft’s AI Investment Platform](https://analyticsindiamag.com/qlib/)
- [微软也搞 AI 量化平台？还是开源的！](https://mp.weixin.qq.com/s/47bP5YwxfTp2uTHjUBzJQQ)
- [微矿 Qlib：业内首个 AI 量化投资开源平台](https://mp.weixin.qq.com/s/vsJv7lsgjEi-ALYUz4CvtQ)

# Contact Us

- 如遇任何问题，请在 [issues](https://github.com/microsoft/qlib/issues/new/choose) 中提问，或在 [gitter](https://gitter.im/Microsoft/qlib) 中留言。
- 如果想为 `Qlib` 做贡献，欢迎[提交 Pull Request](https://github.com/microsoft/qlib/compare)。
- 其他事宜欢迎通过邮箱联系我们（[qlib@microsoft.com](mailto:qlib@microsoft.com)）。
  - 我们正在招聘新成员（全职与实习），欢迎投递简历！

加入即时通信讨论群：
|[Gitter](https://gitter.im/Microsoft/qlib)|
|----|
|![image](https://github.com/microsoft/qlib/blob/main/docs/_static/img/qrcode/gitter_qr.png)|

# Contributing

感谢所有贡献者！
<a href="https://github.com/microsoft/qlib/graphs/contributors"><img src="https://contrib.rocks/image?repo=microsoft/qlib" /></a>

在 2020 年 9 月作为开源项目发布到 Github 之前，Qlib 一直是我们团队的内部项目。很遗憾内部提交历史未保留。团队中包括 Ruihua Wang、Yinda Zhang、Haisu Yu、Shuyu Wang、Bochen Pang 以及 [Dong Zhou](https://github.com/evanzd/evanzd) 在内的许多人为 Qlib 做出了大量贡献。尤其感谢 [Dong Zhou](https://github.com/evanzd/evanzd)，他完成了 Qlib 的初版。

## Guidance

本项目欢迎各种形式的贡献与建议。  
**以下是提交 Pull Request 前应参考的[代码规范与开发指南](docs/developer/code_standard_and_dev_guide.rst)。**

贡献并不困难。解决一个 issue（哪怕只是回答 [issues](https://github.com/microsoft/qlib/issues) 或 [gitter](https://gitter.im/Microsoft/qlib) 中提出的问题）、修复/提交一个 bug、改进文档甚至修正一个错别字，都是对 Qlib 的重要贡献。

例如，如果你希望为 Qlib 的文档/代码做贡献，可以参考下图中的步骤。

<p align="center">
  <img src="https://github.com/demon143/qlib/blob/main/docs/_static/img/change%20doc.gif" />
</p>

如果不知道如何开始贡献，可以参考下列示例。
| 类型 | 示例 |
| -- | -- |
| 解决问题 | [回答问题](https://github.com/microsoft/qlib/issues/749)；[报告](https://github.com/microsoft/qlib/issues/765)或[修复](https://github.com/microsoft/qlib/pull/792) Bug |
| 文档 | [提升文档质量](https://github.com/microsoft/qlib/pull/797/files)；[修正错别字](https://github.com/microsoft/qlib/pull/774) |
| 功能 | 实现[需求功能](https://github.com/microsoft/qlib/projects)，如[这个 PR](https://github.com/microsoft/qlib/pull/754)；[重构接口](https://github.com/microsoft/qlib/pull/539/files) |
| 数据集 | [新增数据集](https://github.com/microsoft/qlib/pull/733) |
| 模型 | [实现新模型](https://github.com/microsoft/qlib/pull/689)，以及[模型贡献指引](https://github.com/microsoft/qlib/tree/main/examples/benchmarks#contributing) |

[Good first issues](https://github.com/microsoft/qlib/labels/good%20first%20issue) 标签标注了适合新手上手的任务。

你可以通过 `rg 'TODO|FIXME' qlib` 找到 Qlib 中一些尚待完善的实现。

如果你希望成为 Qlib 的维护者并贡献更多（例如帮助合并 PR、分类 issue），请发送邮件至 [qlib@microsoft.com](mailto:qlib@microsoft.com)。我们很乐意帮助你获得相应权限。

## License

大多数贡献需要你同意一份贡献者许可协议（CLA），以声明你拥有并授权我们使用你的贡献。详情请访问 https://cla.opensource.microsoft.com。

当你提交 Pull Request 时，CLA 机器人会自动判断是否需要你签署协议，并在 PR 上给出提示（例如状态检查、评论）。按照提示操作即可。对于所有使用我们 CLA 的仓库，你只需签署一次。

本项目遵循 [Microsoft 开源行为准则](https://opensource.microsoft.com/codeofconduct/)。
更多信息请见 [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/)，如有其他问题或意见也可联系 [opencode@microsoft.com](mailto:opencode@microsoft.com)。
