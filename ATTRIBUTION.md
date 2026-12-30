# 归属与权利边界

本公开库由 **turbo998** 维护。Personal agents 的中文分析、比较组织、统一 benchmark 合同及 18 个合成案例为原创整理，使用 AI 辅助研究与独立另进程 AI 审阅；不冒称人工认证或产品实测。

## 本库专题引用

2026-12-30 AI 陪伴系统专题以 DasterProkio 的 [Awesome AI Companion](https://github.com/DasterProkio/awesome-ai-companion)（CC BY 4.0）为发现入口；章节结构、选型和原型验收场景为原创，项目事实另查上游固定版本。未再分发目录条目描述、代码或素材。

2026-12-20 Cinetic/Knolo 企业应用研究收录原创架构分析、公开来源元数据、
合成 TCO 与参考契约演示。Cinetic 能力引用自 `Leonxlnx/cinetic`（MIT），
Knolo 能力引用自 `HiveForensics-AI/knolo-core`（Apache-2.0），均未进行产品性能复现。
微软图标来自官方 Azure V25 集合，限架构图与文档用途。完整第三方网页、录音、
品牌素材和上游技能源码不在本增补包中；许可不能外推至这些资产。

Anarlog 会议知识专题引用 `fastrepl/anarlog` 核心 MIT 代码与官方产品文档；
Pro、CloudSync、分享和 Cloud API 受单独服务条款约束。macOS 启动样本为
上游报告，未独立复现；会议、模型与真实 ROI 未测量。参考规则与 TCO 为原创合成示例。

企业 AI 网关专题以固定版本的 freellmapi、LiteLLM、Bifrost 和微软官方文档开展原创
场景与架构分析，不重新分发上游完整 README 或源码。核心/企业版、提供商和托管服务
许可分别核验；合成范围小计不是厂商报价，未部署网关或运行模型。

Agent Skills 专题引用 Google 的 Apache-2.0 仓库、Agent Skills/MCP 规范和微软
官方连接文档。117提示的 SDK 评估及百分比为上游报告，未独立复现；不反推通过数量。
本包不分发上游技能文件或评测题目，六个参考控制样本与任务预算均为原创合成数据。

框架更新包保留独立源提交 `427034ead8815b1ebe133c4b9f8a1afa79741cdd` 的公开归档：
Knolo、AG-UI、Omega 与 Mirabase 的企业应用分析、合成参考控制、预算和观测证据。
上游能力未独立复现；项目与素材许可按各专题来源记录核验。

| 专题 / 内容 | 公开出处与归属 |
|---|---|
| **Terminal-Bench 4.1 (`tbench.ai` / Harbor Framework) 架构、帕累托经济学与 66 项容器 Agent 深度评测 (`terminal-bench-4-1`，2026-11-19)** | 公开榜单与数据集元数据引用自 Stanford & Laude Institute 维护的 [Terminal-Bench (`tbench.ai`)](https://www.tbench.ai/)、[`harbor-framework/terminal-bench@v4.1.0`](https://github.com/harbor-framework/terminal-bench/releases/tag/v4.1.0)（`Apache-2.0`）与 [Harbor Hub Dataset](https://hub.harborframework.com/datasets/terminal-bench/terminal-bench/5)（快照时间 `2026-11-19T03:41:57Z`，干净汇总包 SHA-256 `2f612504302183339b0b6e37938aa7adcb2728279ac839a8d548f052a47959cc`，标注 `anonymized_reported` / `public_leaderboard_snapshot`, `independently_reproduced=false`）。本库仅收录原创架构分析、帕累托计算与无污染汇总指标（零题目原文、零判分脚本、零 Canary GUID）；完整核验台账见 [`docs/research/terminal-bench-4-1/evidence.json`](docs/research/terminal-bench-4-1/evidence.json) |
| **GPT-6.2 Sol 全档推理强度实测与二十一模型前沿编码/校准路由深度评测（增补报告 9，2026-11-18）** | 一手部分为本库原创 27 轮原生 Copilot CAPI 实测（`measured`, `independently_reproduced=true`，预运行提示词冻结时间戳 `2026-11-18T07:13:06.494325+00:00`，确定性验证器 SHA-256 `58863f19d212670dfa31482a7dbb1696c7a73d7c6a8a1b8bf7bdaa5bfd8ed5d8`）；外部 18 项 Day-2 公开基准交叉锚定引用自 [Artificial Analysis v5.0.1](https://artificialanalysis.ai/models/gpt-6-2-sol)、[Vals AI](https://www.vals.ai/models/openai_gpt-6.2-sol)、[LiveBench 2.0](https://livebench.ai/)、[ARC Prize](https://arcprize.org/leaderboard) 与 [OpenAI API Pricing](https://openai.com/api/pricing/)（`reported`），历史 20 模型基线引用自 [`satomic/copilot-benchmark`](https://github.com/satomic/copilot-benchmark/tree/a191383571a13143685fd6f7787512c4e281a9ba)（固定 commit `a191383571a13143685fd6f7787512c4e281a9ba`）。完整核验台账见 [`docs/research/gpt-6-2-sol-benchmark/evidence.json`](docs/research/gpt-6-2-sol-benchmark/evidence.json) |
| **Microsoft DEFEND 合作伙伴剧本与 SMB 安全工具包 (`defend-partner-playbook`) 及专项子课题 Security AI Landing Zone 与 Frontier SOC (`security-ai-landing-zone`)** | 基于微软合作伙伴赋能材料《DEFEND Partner Playbook》（53 页，SHA-256 `0298c3bb248a0465d9a1c250ccb1fd1eb631ef5787137d6bbb9a3fc07babad46`，显式标注为合作伙伴开发的服务构建框架而非微软官方 SKU）、《Security Partner Toolkit for SMB》公开链接资产（[`microsoft/DataSecurityGuidedAssistant`](https://github.com/microsoft/DataSecurityGuidedAssistant)、[`microsoft/SOWGenerator`](https://github.com/microsoft/SOWGenerator) MIT License、[`microsoft/BestPractice_Deploy-Scripts`](https://github.com/microsoft/BestPractice_Deploy-Scripts)）及《The path to the Frontier: AI for Security × Security for AI》（42 页，SHA-256 `f82c91ebd5e9a3be3c0a95402dfa3fc483089dfb3e4bcd719609f4341d6864df`）进行脱敏架构重构与确定性验证。所有个人姓名、邮箱与追踪参数均已剥离；完整台账见 [`docs/research/defend-partner-playbook/evidence.json`](docs/research/defend-partner-playbook/evidence.json) 与 [`docs/research/security-ai-landing-zone/evidence.json`](docs/research/security-ai-landing-zone/evidence.json) |
| **Gemini 4 Carbon 网安/长程智能体与 Coding Agent 二十模型基准深度评测（增补报告 6）** | Google DeepMind 公开技术博客 [Introducing Gemini 4 Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/) 与官方评测报告 [`gemini_4_carbon_model_evaluation.pdf`](https://storage.googleapis.com/deepmind-media/gemini/gemini_4_carbon_model_evaluation.pdf)（`2026-10-28`，`anonymized_reported`, `independently_reproduced=false`），以及公开基准仓库 [`satomic/copilot-benchmark`](https://github.com/satomic/copilot-benchmark/tree/a191383571a13143685fd6f7787512c4e281a9ba)（固定 commit `a191383571a13143685fd6f7787512c4e281a9ba`）。完整核验台账见 [`docs/research/gemini-4-carbon-and-20-model-benchmark/evidence.json`](docs/research/gemini-4-carbon-and-20-model-benchmark/evidence.json) |
| **构建 E2B 沙箱韧性：Nomad 心跳机制的发现与实践 (`e2b-nomad-heartbeat-resilience`)** | 公开技术案例文章 [构建 E2B 沙箱韧性：Nomad 心跳机制的发现与实践](https://robinsujob.github.io/zh/p/e2b-sandbox-resilience-nomad-heartbeats/) / [English](https://robinsujob.github.io/p/e2b-sandbox-resilience-nomad-heartbeats/)（`anonymized_reported`, `independently_reproduced=false`），以及固定 commit 源码核验 [`hashicorp/nomad@bf24b0dd97430d3b364b68b1f7375e85e585778f`](https://github.com/hashicorp/nomad/tree/bf24b0dd97430d3b364b68b1f7375e85e585778f)（MPL-2.0）、[`hashicorp/yamux@v0.1.2`](https://github.com/hashicorp/yamux/tree/v0.1.2)（MPL-2.0）、[`e2b-dev/runtime@afaaeaef96aae86f65ce60bf38fe083e7638a28e`](https://github.com/e2b-dev/runtime/tree/afaaeaef96aae86f65ce60bf38fe083e7638a28e)（Apache-2.0）。完整核验台账见 [`docs/research/e2b-nomad-heartbeat-resilience/evidence.json`](docs/research/e2b-nomad-heartbeat-resilience/evidence.json) |
| **SKY-001 工程世界模型与 Coding Agent 十九模型基准深度评测（增补报告 5）** | 公开基准仓库 [`satomic/copilot-benchmark`](https://github.com/satomic/copilot-benchmark/tree/a191383571a13143685fd6f7787512c4e281a9ba)（固定 commit `a191383571a13143685fd6f7787512c4e281a9ba`，`anonymized_reported`, `independently_reproduced=false`）及 Skyfall AI 公开技术博客与产品页（`https://skyfall.ai/blog/introducing-sky-001`，JS Bundle SHA-256 记录于 [`docs/research/sky-001-and-coding-agent-19-model-benchmark/evidence.json`](docs/research/sky-001-and-coding-agent-19-model-benchmark/evidence.json)） |
| **Agent Forge (FAF v2) vs. Microsoft AGENT-FORGE 架构对比与契约评测** | `customer-success-microsoft/faf-agents`（固定 commit `a740ad88afa0b054e656207e72205002ca6744f0`，MIT License，含源自 Anthropic Claude Code Skills 的文档技能声明）与公开仓库 [`microsoft/agent-forge`](https://github.com/microsoft/agent-forge/tree/655ff3401d18bd000252907a512a3f674114f708)（`@agent-forge-copilot/cli@0.3.0`，固定 commit `655ff3401d18bd000252907a512a3f674114f708`，MIT License）。完整核验台账见 [`docs/research/faf-vs-agent-forge/evidence.json`](docs/research/faf-vs-agent-forge/evidence.json) |
| **Agent Skills 工程化光谱 (`Ryan Doser` / `anatomy`) 与 AST 逆向引擎 (`morluto/rea`) 研究** | 上游开源仓库 [`morluto/rea`](https://github.com/morluto/rea)（MIT License，个人 Fork [`turbo998/rea`](https://github.com/turbo998/rea)）、[`wheresryan22/anatomy`](https://github.com/wheresryan22/anatomy) 及 Ryan Doser 公开产品页（`ryandoser.com` / `skills.ryandoser.com`）。被逆向 H5 应用《废土斗机祭 (Scrap Swarm)》源自本账号自有开源仓库 [`turbo998/scrap-swarm`](https://github.com/turbo998/scrap-swarm) 与 [`turbo998/ai-gaming-lab`](https://github.com/turbo998/ai-gaming-lab) |
| **Omarchy agent 设计机制与契约评测** | 上游公开入口 `basecamp/omarchy`、规范仓库 `omacom/omarchy`，固定 commit [`9480d1b6a98156314dbabe6bfef08f39f8b9cd07`](https://github.com/omacom/omarchy/commit/9480d1b6a98156314dbabe6bfef08f39f8b9cd07)；原维护者及根 `LICENSE`（MIT）版权归属 David Heinemeier Hansson。轻量平台比较引用 Anthropic 与 GitHub 官方文档（W1–W7）。完整可复核台账见 [`docs/research/omarchy-agent-design/evidence.json`](docs/research/omarchy-agent-design/evidence.json) |
| **Personal agents：产品、资格、控制及政策声明** | Meta/Muse；x.ai 与 Cursor；OpenAI；Google/Gemini/Google Cloud；Spear Street Technology, Inc. d/b/a Instinct。准确页面与读取范围见 S1–S17 |
| **Personal agents：第三方比较与产品观察** | Every；Dhravya Shah / Supermemory；Personal Agent Bench / Zentor。商业利害、方法限制及未复算状态见 S18–S22 |
| **Personal agents：Benchmark 论文与文档** | GAIA 作者及 arXiv/Hugging Face；OSWorld 作者及 xlang-ai maintainers；τ 系列作者及 Sierra Research。版本、固定公开 commit 与访问边界见 B1–B9 |

完整可复核引用：[Omarchy evidence.json](docs/research/omarchy-agent-design/evidence.json) · [Personal agents evidence.json](docs/research/personal-agents/evidence.json) · [第三方声明](THIRD_PARTY_NOTICES.md)。保留研究所需且本就公开的 source attribution；不刊登上游私人会话、实际联系人、账号、媒体、题目库、完整上游代码或完整原文。

## 许可与再分发

本库以原创概述及必要公开链接引用来源。产品名称和商标属于各自权利人，不代表背书。公开可读不等于允许复制第三方素材；本站未将第三方网页、政策、数据、VM images、媒体或产品内部材料纳入任何统一开源许可。

上游 OSWorld root code 的 Apache-2.0、τ repositories root code 的 MIT，仅描述相应上游代码，**不覆盖**本库引用的其他素材或产品 benchmark 权利。GAIA 数据 gated/anti-resharing，未下载或再发布；Instinct Terms 对 benchmarking 的限制保持有效。

本库目前未授予统一的再分发许可；需要复用原创正文或合成案例时，应先确认相应许可。案例中的项目、人员角色、地址和 canary 都是合成 fixture，保留示例域只用于隔离 mock world，禁止据此对公共互联网执行动作。

<!-- night-2026-12-22:start -->
## 2026-12-22 · Original enterprise application research / 原创企业应用研究

This increment contains original bilingual scenario/architecture/selection analysis, synthetic economics and factual public repository observations. Upstream capabilities remain reported and not independently reproduced; no full third-party webpage, upstream codebase, private source or operational manifest is redistributed.

本增补保存原创双语场景/架构/选型分析、合成经济情景和公开仓库事实观察。不重新分发完整第三方网页、上游代码库、私有源或运维清单。项目身份与来源保留于各专题；跨域包仅链接，不额外复制其载荷。

[Archive and transformation ledger](workshops/github-trending-radar/nightly/2026-12-22/archive-provenance.json).
<!-- night-2026-12-22:end -->
