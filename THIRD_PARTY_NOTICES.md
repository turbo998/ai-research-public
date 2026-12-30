# 第三方声明

## 2026-12-30 AI 陪伴系统架构研究

[固定来源与许可范围](docs/research/ai-companion-architecture/evidence.json)。发现目录为 CC BY 4.0。Open-LLM-VTuber 的主代码许可与 Live2D 示例条款不同；Callhome 使用 PolyForm Noncommercial 1.0.0。本专题未再分发第三方代码、语音、模型、形象或数据集。

## 2026-12-20 企业 AI 应用与选型研究

`Leonxlnx/cinetic`（MIT）与 `HiveForensics-AI/knolo-core`（Apache-2.0）
仅作为公开项目能力与架构边界的来源，不代表产品认证或性能复现。
Remotion 与托管视频服务受独立商业条款约束；音乐、字体与品牌资产必须独立授权。
微软官方 Azure V25 图标仅依照其架构图和文档使用条件嵌入原创 SVG。
本增补不重新分发完整第三方网页、上游技能源码或示例影片。

`fastrepl/anarlog` 核心 MIT 许可不涵盖其 Pro/云服务，也不是隐私或行业认证。
Anarlog 会议知识报告仅引用公开能力与明确未复现的启动样本；六个参考案例和预算为
原创合成数据，没有采集实际会议或处理客户记录。

网关专题引用 freellmapi 的 MIT 核心、LiteLLM 的 MIT 范围及独立企业目录许可、
Bifrost 的 Apache-2.0 核心与微软托管服务文档。此归档仅含原创分析及自有合成数据，
不把 OSS 许可、免费额度、模型别名或代理自建外推为企业 SLA、模型身份证明或隐私认证。

Agent Skills 专题以 `google-gemini/gemini-skills`（Apache-2.0）为公开能力来源；
客户端、模型提供商与技能资源许可独立。Google SDK 分数只是未复现的历史报告，
不是端到端产品认证；不复制其评测提示或完整技能源码。

## Terminal-Bench 4.1 (`tbench.ai` / Harbor Framework) 架构、帕累托经济学与 66 项容器 Agent 深度评测（2026-11-19）

- **Terminal-Bench & Harbor Framework (`harbor-framework/terminal-bench@v4.1.0`)**：上游评测框架采用 `Apache-2.0` 许可证（由 Stanford 与 Laude Institute 社区维护）。本库专题（[`docs/research/terminal-bench-4-1/`](docs/research/terminal-bench-4-1/README.md)）基于 `2026-11-19T03:41:57Z` 公开排行榜与任务级统计快照（标注 `anonymized_reported` / `public_leaderboard_snapshot`, `independently_reproduced=false`）开展原创帕累托经济学、多模型路由与领域反馈机理评述；为防止基准训练集污染，本库严禁且未收录任何题目正文、测试判分源码或 Canary GUID 字符串。涉及各参评模型与 CLI Agent 的产品名称及商标均归各自权利人所有。

## GPT-6.2 Sol 全档推理强度实测与二十一模型前沿编码/校准路由深度评测（增补报告 9，2026-11-18）

- **原生 27 轮 CAPI 实测与密封验证器 (`docs/research/gpt-6-2-sol-benchmark/`)**：测试提示词包（`P1`–`P4`）、60 项隐藏工程断言与 12 项校准路由断言验证器（`simulator/verify_sol62_suite.py`）均为本库原创资产，不含任何第三方受保护题库或客户私有数据。
- **Day-2 公开评测榜单引用**：18 项外部基准分数按原发布机构（Artificial Analysis、Vals AI、LiveBench 2.0、ARC Prize、Harvey LAB-AA、OpenAI 官方定价文档）署名引用（采样日期 `2026-11-18`），商标与评测榜单版权归各自发布方所有；完整来源 URL 台账见 [`docs/research/gpt-6-2-sol-benchmark/evidence.json`](docs/research/gpt-6-2-sol-benchmark/evidence.json)。

## Microsoft DEFEND 合作伙伴剧本、SMB 安全工具包与 Security AI Landing Zone 研究

- **DEFEND Partner Playbook (`docs/research/defend-partner-playbook/`)**：原始参考材料显式包含微软合作伙伴剧本免责声明（属合作伙伴开发的服务构建体系，不代表微软官方产品或 SKU 承诺）。本库仅收录去标识化后的架构模型、41 项能力矩阵、51 项退出门禁与原创确定性验证器（`simulator/defend_tier_readiness_verifier.py`）。
- **Microsoft Security Partner Toolkit for SMB 开源仓库引用**：[`microsoft/DataSecurityGuidedAssistant`](https://github.com/microsoft/DataSecurityGuidedAssistant)（v2.0.1572）、[`microsoft/SOWGenerator`](https://github.com/microsoft/SOWGenerator)（MIT License）与 [`microsoft/BestPractice_Deploy-Scripts`](https://github.com/microsoft/BestPractice_Deploy-Scripts)（PowerShell 7+ `SMBBestPracticeTool`）。本库仅引用其公开架构、任务分类与脚本门禁机制，不重新分发完整上游仓库代码。
- **Security AI Landing Zone & Frontier SOC (`docs/research/security-ai-landing-zone/`)**：基于 42 页《The path to the Frontier: AI for Security × Security for AI》进行脱敏整理（已剥离演讲者个人姓名与追踪参数）。文中提及的 Microsoft 365、Copilot、Microsoft Agent 365、Entra、Purview、Defender、Sentinel、ISOC、MDASH 等产品名称与商标均归 Microsoft Corporation 所有；Dragos 与 Gambit Security 威胁情报引用自 Slide 3 公开报道摘要。

## Gemini 4 Carbon 网安/长程智能体与 Coding Agent 二十模型基准深度评测（增补报告 6）

- **Google DeepMind (`Gemini 4 Carbon`)**：基于公开技术文章 `https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/` 与官方评测报告 `https://storage.googleapis.com/deepmind-media/gemini/gemini_4_carbon_model_evaluation.pdf`（`2026-10-28`）中披露的 17 项核心基准、网安防御子榜单与 Gray Swan IPI 对抗指标进行独立算术核验与架构评述（[`docs/research/gemini-4-carbon-and-20-model-benchmark/`](docs/research/gemini-4-carbon-and-20-model-benchmark/README.md)，标注 `anonymized_reported`, `independently_reproduced=false`），不代表获得 Fairwind Program 闭源模型权重或私有评测集许可。
- **[`satomic/copilot-benchmark`](https://github.com/satomic/copilot-benchmark/tree/a191383571a13143685fd6f7787512c4e281a9ba)**：固定 commit `a191383571a13143685fd6f7787512c4e281a9ba`。本库保留去标识化后的 19 个公开 Copilot CLI 模型统计汇总并与第 20 模型 `Gemini 4 Carbon` 对齐分析，不重分发完整上游运行工作区文件。

## SKY-001 工程世界模型与 Coding Agent 十九模型基准深度评测（增补报告 5）

- **[`satomic/copilot-benchmark`](https://github.com/satomic/copilot-benchmark/tree/a191383571a13143685fd6f7787512c4e281a9ba)**：固定 commit `a191383571a13143685fd6f7787512c4e281a9ba`（`2026-10-15T08:28:58Z`）。本库收录去标识化后的 19 模型统计汇总、帕累托前沿分析与原创离线验证脚本（[`docs/research/sky-001-and-coding-agent-19-model-benchmark/`](docs/research/sky-001-and-coding-agent-19-model-benchmark/README.md)，标注 `anonymized_reported`, `independently_reproduced=false`），不重分发完整上游运行工作区文件。
- **Skyfall AI (`SKY-001`)**：基于公开技术文章 `https://skyfall.ai/blog/introducing-sky-001` 与公开前端生产包（`index-D5BqB7X_.js` / `article-D6mnIEDb.js`）中披露的基准统计指标进行独立算术核验与架构评述，不代表获得闭源模型或原始 3D 资产许可。

## Agent Forge (FAF v2) vs. Microsoft AGENT-FORGE 研究

- **`customer-success-microsoft/faf-agents` (Agent Forge / FAF v2.0.1)**：固定 commit `a740ad88afa0b054e656207e72205002ca6744f0`，上游根 `LICENSE` 为 MIT License（其中 `docx`、`pptx`、`xlsx`、`pdf` 技能包含源自 Anthropic Claude Code Skills 的许可与归属声明）。本公开库仅保留脱敏后的架构机制分析、量化评分权重公式摘要与元数据（[`docs/research/faf-vs-agent-forge/`](docs/research/faf-vs-agent-forge/README.zh-CN.md)），不复制或再分发上游插件源码、完整提示词正文或任何内部客户材料。
- **[`microsoft/agent-forge`](https://github.com/microsoft/agent-forge/tree/655ff3401d18bd000252907a512a3f674114f708) (`@agent-forge-copilot/cli@0.3.0`)**：固定 commit `655ff3401d18bd000252907a512a3f674114f708`，上游根 `LICENSE` 为 MIT License。本库仅保留原创中英双语对比分析、契约评测统计与已核验 blob 元数据，不重新分发完整 CLI 源代码。

## Omarchy Agent 设计机制研究

- **上游仓库**：[omacom/omarchy](https://github.com/omacom/omarchy/tree/9480d1b6a98156314dbabe6bfef08f39f8b9cd07)（请求入口别名 `basecamp/omarchy`），固定 commit `9480d1b6a98156314dbabe6bfef08f39f8b9cd07`。
- **上游许可证**：固定 [LICENSE](https://github.com/omacom/omarchy/blob/9480d1b6a98156314dbabe6bfef08f39f8b9cd07/LICENSE#L1-L20) 为 MIT 文本，`Copyright (c) David Heinemeier Hansson`。
- **本公开库处理边界**：[本研究](docs/research/omarchy-agent-design/README.md)与[测试报告](docs/research/omarchy-agent-design/test-report.md)不重新分发完整上游源码、技能文件、模板、官网正文或媒体，仅保存原创中文分析、固定 SHA/行号链接、参数/字段契约摘要与已核验来源元数据；不将上游根 MIT 许可证外推至第三方 CLI 二进制、商标、模型或云服务条款。
- **官方对比资料（W1–W7）**：Anthropic 与 GitHub 官方文档各自受其服务与文档条款约束；在线访问日期与产品适用条件记录于 [`docs/research/omarchy-agent-design/evidence.json`](docs/research/omarchy-agent-design/evidence.json)。

## Personal Agents 五产品比较研究

- 相关消费级/企业级 Agent 产品声明、第三方观察与公开 Benchmark 论文（GAIA、OSWorld、τ-bench）的归属与权利边界见 [归属与权利边界](ATTRIBUTION.md) 与 [`docs/research/personal-agents/evidence.json`](docs/research/personal-agents/evidence.json)。

## Agent Skills 工程化光谱 (`Ryan Doser` / `anatomy`) 与 AST 逆向引擎 (`morluto/rea`) 研究

- **`morluto/rea`**：上游仓库 [`morluto/rea`](https://github.com/morluto/rea) 采用 MIT 许可证。本库收录其架构分析及对自有开源应用 [`turbo998/scrap-swarm`](https://github.com/turbo998/scrap-swarm) 生成的 `ev_<sha256>` 证据台账（[`docs/research/agent-skills-and-rea/evidence/rea-evidence-ledger.json`](docs/research/agent-skills-and-rea/evidence/rea-evidence-ledger.json)）。
- **`wheresryan22/anatomy`**：上游仓库 [`wheresryan22/anatomy`](https://github.com/wheresryan22/anatomy) 提供等轴测 SVG 几何构建器与光线投射校验器，本库仅对其 L3 确定性几何校验器（Ray-Cast Verifier）工程模式进行架构评述（[`docs/research/agent-skills-and-rea/findings/03-anatomy-mechanical-skill.md`](docs/research/agent-skills-and-rea/findings/03-anatomy-mechanical-skill.md)）。
- **Ryan Doser Skills 分析**：仅基于其公开网页与免费公开示例 `anti-slop.md` 进行结构与商业模式分析，不收录或分发任何付费私有仓库内容。

## 构建 E2B 沙箱韧性：Nomad 心跳机制的发现与实践 (`e2b-nomad-heartbeat-resilience`)

- **公开故障注入案例研究**：基于 `https://robinsujob.github.io/zh/p/e2b-sandbox-resilience-nomad-heartbeats/` 与英文版公开披露的测试统计及架构图进行独立整理与确定性建模（标注 `anonymized_reported`, `independently_reproduced=false`）。
- **上游开源仓库源码引用**：[`hashicorp/nomad@bf24b0dd97430d3b364b68b1f7375e85e585778f`](https://github.com/hashicorp/nomad/tree/bf24b0dd97430d3b364b68b1f7375e85e585778f)（MPL-2.0）、[`hashicorp/yamux@v0.1.2`](https://github.com/hashicorp/yamux/tree/v0.1.2)（MPL-2.0）与 [`e2b-dev/runtime@afaaeaef96aae86f65ce60bf38fe083e7638a28e`](https://github.com/e2b-dev/runtime/tree/afaaeaef96aae86f65ce60bf38fe083e7638a28e)（Apache-2.0）。本库仅引用行号锚点与最小说明性代码片段，不重分发上游源码。

<!-- night-2026-12-22:start -->
## 2026-12-22 · Source and service boundaries / 来源与服务边界

Project names and cited public documentation remain with their owners. Original reports do not extend core OSS licenses to hosted services, models, content, voices or cloud SLAs. No model benchmark scores or copied vendor icon packs are introduced by this Radar archive.

项目与文档归各权利人；开源核心许可不外推至托管服务、模型、教材、声音或云 SLA。本次 Radar 归档不引入模型基准分数或复制厂商图标包。
<!-- night-2026-12-22:end -->
