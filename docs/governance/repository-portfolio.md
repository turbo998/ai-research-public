# 仓库分类与维护边界

[English](repository-portfolio.en.md)

本目录只列出公开仓库，不导出私有仓库清单或隐私审计明细。分类与入口收敛不等于代码已经迁移；保留现有 URL、历史和上游许可。

2027-01-01 · **59 个公开仓库**。保留原有 `portfolio-*` 导航分类，
补充工程领域标签，不改变仓库可见性或许可证。

## 本轮核查与合并决策

账户清单包含 76 个仓库。本轮读取了全部仓库的托管元数据，扫描了当前默认分支中
68,082 个支持的文本文件（包含跨仓副本）：70 个仓库覆盖所选文本类型，另 6 个
大型仓库各选取至多 600 个文件。超过 2 MiB、二进制及未支持的文件类型不在该计数内。
这是覆盖数量，不是唯一文件数量，也不是全仓无泄露保证；`claude-code` 本轮已可获取。

按路径及 Git blob 对比形成以下维护边界：

| 仓库组合 | 同路径且内容完全相同 | 同路径但内容不同 | 决策 |
| --- | --- | --- | --- |
| data-lab / microsoft-fabric-learning-plan | 1,880 | 6 | 实验主入口归 data-lab；课程单独维护。共享内容按固定版本快照管理，完成全部入链映射前不物理迁移。 |
| ai-infra-lab / ai-infra-research | 9 | 5 | 保持独立：各自另有 1,864 和 9,430 个独有路径。 |
| Azure-Infra-Lab / ai-infra-research | 2 | 4 | 工作坊编排链接研究成果，不因名称相近就合并。 |
| FDE-on-GitHub-Copilot-Practice-Book / fde-engineering-playbook | 2 | 3 | 实践书与实施手册保持独立；迁移前确认来源与许可。 |

本轮重新核对 Git blob，以上四组的同路径比较数量保持不变。分类合并仍采用
“单一维护入口 + 保留独立产品与兼容快照”，不删除仓库或改写来源历史。
新纳入的 `azure-foundry-fabric-monitoring` 属于云平台与 FinOps：已添加领域标签，
启用合并后删除分支和 Dependabot 安全更新；原生 Secret scanning 与 Push protection 已启用。

**2026-12-25 历史治理记录：**50 个仓库的标签更新已回读核实，原有标签保留。4 个没有工作流的仓库已将
Actions 默认权限收紧为只读并禁止工作流批准 PR；`hypercomputer-training-jobs`
默认分支已禁止强推和删除。未删除、归档、重新授权或公开任何仓库，也未强推历史。

私有事件明细不在此公开。已确认的运行态暴露在所属私有仓库处理，并增加暂存区检查，
用仅导出源码的脚本替换自动复制原始状态的旧机制。凭据撤销及历史清理仍是需要账户
持有人单独执行的事件处置步骤。

### 覆盖边界与未完成项

本轮未穷尽审查二进制、超大或不受支持文件，以及大型仓库未选取的文本。历史提交、非默认分支、
Wiki 历史、发布附件、Actions 产物及在线 Pages 输出未做穷尽检查。
保留第三方署名与许可证，不擅自为缺失许可证的代码补授权。
依赖告警需要单独按严重度及可达性分诊，不能盲目批量升级。
服务端零条未关闭凭据告警不代表零泄露。

依赖锁文件应指向可公开复现的官方源；迁移必须逐包验证版本和完整性哈希。
本轮访问官方 npm registry 出现 TLS 握手失败，不能核对的镜像地址未盲目替换。
Dependabot 告警需按严重度、实际可达性及兼容性逐项修复；启用自动安全更新不等于告警已清零。

## 先看哪里 / Start here

| 领域 | 主入口 | 维护边界 |
| --- | --- | --- |
| AI 基础设施 / AI infrastructure | [ai-infra-research](https://github.com/turbo998/ai-infra-research) | ai-infra-lab 保留平台架构与可执行测算；Azure-Infra-Lab 保留工作坊编排。 |
| 数据平台 / Data platforms | [data-lab](https://github.com/turbo998/data-lab) | 学习路径保留在 microsoft-fabric-learning-plan；Mirroring 专题保留独立规格。Azure 工作坊中的副本按快照处理。 |
| Agent 工程 / Agent engineering | [Agent-Harness-Engineering-on-Azure-and-GitHub-Copilot](https://github.com/turbo998/Agent-Harness-Engineering-on-Azure-and-GitHub-Copilot) | 方法论、FDE 手册、运行时插件和产品 demo 分层维护，不因同用 Copilot 而混为单仓。 |
| 语音 / Voice | [voice-agent-lab](https://github.com/turbo998/voice-agent-lab) | 通用实验作为入口；联络中心、无障碍伴侣和可安装 GPT Live 产品独立版本化。 |
| 研究与评测 / Research and benchmarks | [ai-research-public](https://github.com/turbo998/ai-research-public) | 公开研究作为索引；benchmark-harness-engineering 独立维护测评协议、执行器和可复现实验。 |
| 视觉与游戏 / Visual and games | [ai-gaming-lab](https://github.com/turbo998/ai-gaming-lab) | 主入口链接独立 demo，不把产品源码、生成资源与工作区运行态混存。 |
| 云基础 / Cloud foundations | [Azure-Infra-Lab](https://github.com/turbo998/Azure-Infra-Lab) | 工作坊入口与部署示例分离；Azure-FAQ、azure-openai-faq 保留各自的 API/运维边界。 |

## 合并与去重门槛

已按 Git blob SHA 比对发现 Data Lab 内容存在完全相同的跨仓快照。因此先收敛维护入口，而不是直接删除镜像、归档仓库或改写历史。

1. 以 data-lab 为数据平台实验入口，microsoft-fabric-learning-plan 保留课程顺序；Azure-Infra-Lab/workshops/data-lab 为兼容快照，不独立演进。
2. 真正迁移前逐文件确认来源、许可、链接、测试、CI、部署和下游引用；保留旧入口到新入口的映射，禁止仅按仓库名称相近就删库。
3. 上游 fork 与原创仓库分开维护；无 LICENSE 不代表可以自由再许可。
4. 公开发布只选择明确允许公开的成果，不从私有仓库或备份自动复制整树。

## 公开仓库目录

### AI 基础设施 · `portfolio-ai-infrastructure`

| Repository | Role | License |
| --- | --- | --- |
| [ai-infra-research](https://github.com/turbo998/ai-infra-research) | primary entry | 未声明，需单独确认 |
| [ai-infra-lab](https://github.com/turbo998/ai-infra-lab) | specialist | 未声明，需单独确认 |
| [Large-MoE-Precision-and-Deployment-Guide](https://github.com/turbo998/Large-MoE-Precision-and-Deployment-Guide) | specialist | 未声明，需单独确认 |
| [hypercomputer-training-jobs](https://github.com/turbo998/hypercomputer-training-jobs) | upstream fork | 未声明，需单独确认 |

### 数据平台 · `portfolio-data-platforms`

| Repository | Role | License |
| --- | --- | --- |
| [data-lab](https://github.com/turbo998/data-lab) | primary entry | 未声明，需单独确认 |
| [microsoft-fabric-learning-plan](https://github.com/turbo998/microsoft-fabric-learning-plan) | specialist | MIT |
| [fabric-mirroring-directlake-agent-demo](https://github.com/turbo998/fabric-mirroring-directlake-agent-demo) | specialist | MIT |

### Agent 工程与工作坊 · `portfolio-agent-engineering`

| Repository | Role | License |
| --- | --- | --- |
| [Agent-Harness-Engineering-on-Azure-and-GitHub-Copilot](https://github.com/turbo998/Agent-Harness-Engineering-on-Azure-and-GitHub-Copilot) | primary entry | 未声明，需单独确认 |
| [Chorus-GitHub-Copilot](https://github.com/turbo998/Chorus-GitHub-Copilot) | specialist | MIT |
| [agentic-commerce-lab](https://github.com/turbo998/agentic-commerce-lab) | specialist | 未声明，需单独确认 |
| [hermes-foundry-memory-plugin](https://github.com/turbo998/hermes-foundry-memory-plugin) | specialist | MIT |
| [hermes-azure-files-plugin](https://github.com/turbo998/hermes-azure-files-plugin) | specialist | MIT |
| [Superpowers-on-GitHub-Copilot](https://github.com/turbo998/Superpowers-on-GitHub-Copilot) | specialist | MIT |
| [azure-sa-skills](https://github.com/turbo998/azure-sa-skills) | specialist | 未声明，需单独确认 |
| [Copilot-HVE-Engineering-Workshop](https://github.com/turbo998/Copilot-HVE-Engineering-Workshop) | specialist | MIT |
| [copilot-byok-foundry-demo](https://github.com/turbo998/copilot-byok-foundry-demo) | specialist | 未声明，需单独确认 |
| [FDE-on-GitHub-Copilot-Practice-Book](https://github.com/turbo998/FDE-on-GitHub-Copilot-Practice-Book) | specialist | NOASSERTION |
| [fde-engineering-playbook](https://github.com/turbo998/fde-engineering-playbook) | specialist | MIT |
| [openclaw-on-azure](https://github.com/turbo998/openclaw-on-azure) | specialist | 未声明，需单独确认 |
| [hermes-on-azure](https://github.com/turbo998/hermes-on-azure) | specialist | MIT |
| [ZCode](https://github.com/turbo998/ZCode) | upstream fork | Apache-2.0 |
| [hermes-agent](https://github.com/turbo998/hermes-agent) | upstream fork | MIT |
| [rea](https://github.com/turbo998/rea) | upstream fork | MIT |
| [Chorus](https://github.com/turbo998/Chorus) | upstream fork | AGPL-3.0 |
| [claude-code](https://github.com/turbo998/claude-code) | upstream fork | 未声明，需单独确认 |
| [drawio-architecture-skill](https://github.com/turbo998/drawio-architecture-skill) | upstream fork | MIT |

### 语音与多模态 · `portfolio-voice-multimodal`

| Repository | Role | License |
| --- | --- | --- |
| [voice-agent-lab](https://github.com/turbo998/voice-agent-lab) | primary entry | MIT |
| [gpt-live-1-demo](https://github.com/turbo998/gpt-live-1-demo) | upstream fork | MIT |
| [AzureVoicePlayground](https://github.com/turbo998/AzureVoicePlayground) | upstream fork | 未声明，需单独确认 |
| [contact-center-on-gpt-realtime](https://github.com/turbo998/contact-center-on-gpt-realtime) | specialist | MIT |
| [qupeiyin-ghcp-demo](https://github.com/turbo998/qupeiyin-ghcp-demo) | specialist | 未声明，需单独确认 |
| [azure-speech-diarization-poc](https://github.com/turbo998/azure-speech-diarization-poc) | specialist | 未声明，需单独确认 |
| [gpt-realtime-2-vision-companion](https://github.com/turbo998/gpt-realtime-2-vision-companion) | specialist | MIT |

### 研究、评测与学习 · `portfolio-research-benchmarks`

| Repository | Role | License |
| --- | --- | --- |
| [ai-research-public](https://github.com/turbo998/ai-research-public) | primary entry | 未声明，需单独确认 |
| [AIPC-Decision-Model-Finetune](https://github.com/turbo998/AIPC-Decision-Model-Finetune) | specialist | 未声明，需单独确认 |
| [benchmark-harness-engineering](https://github.com/turbo998/benchmark-harness-engineering) | specialist | MIT |
| [copilot-benchmark](https://github.com/turbo998/copilot-benchmark) | upstream fork | 未声明，需单独确认 |
| [model-router](https://github.com/turbo998/model-router) | upstream fork | 未声明，需单独确认 |
| [test-copilot-asr-benchmarking](https://github.com/turbo998/test-copilot-asr-benchmarking) | upstream fork | 未声明，需单独确认 |
| [vibe-coding-notes](https://github.com/turbo998/vibe-coding-notes) | specialist | 未声明，需单独确认 |
| [david-share](https://github.com/turbo998/david-share) | upstream fork | MIT |

### 视觉生成与游戏 · `portfolio-visual-gaming`

| Repository | Role | License |
| --- | --- | --- |
| [ai-gaming-lab](https://github.com/turbo998/ai-gaming-lab) | primary entry | MIT |
| [scrap-swarm](https://github.com/turbo998/scrap-swarm) | specialist | 未声明，需单独确认 |
| [tomageddon](https://github.com/turbo998/tomageddon) | upstream fork | MIT |
| [MoneyPrinterTurbo](https://github.com/turbo998/MoneyPrinterTurbo) | upstream fork | MIT |

### 安全与运维 · `portfolio-security-operations`

| Repository | Role | License |
| --- | --- | --- |
| [turnstile](https://github.com/turbo998/turnstile) | upstream fork | MIT |

### 云平台基础与 FinOps · `portfolio-cloud-foundations`

| Repository | Role | License |
| --- | --- | --- |
| [Azure-Infra-Lab](https://github.com/turbo998/Azure-Infra-Lab) | primary entry | 未声明，需单独确认 |
| [Azure-Foundry-Quick-Start](https://github.com/turbo998/Azure-Foundry-Quick-Start) | specialist | 未声明，需单独确认 |
| [Azure-FAQ](https://github.com/turbo998/Azure-FAQ) | specialist | 未声明，需单独确认 |
| [azure-openai-faq](https://github.com/turbo998/azure-openai-faq) | specialist | MIT |
| [azure-foundry-fabric-monitoring](https://github.com/turbo998/azure-foundry-fabric-monitoring) | upstream fork | 未声明，需单独确认 |

### 独立应用与工具 · `portfolio-application-demos`

| Repository | Role | License |
| --- | --- | --- |
| [Vibe-Trading](https://github.com/turbo998/Vibe-Trading) | upstream fork | MIT |
| [tokenusagealert](https://github.com/turbo998/tokenusagealert) | upstream fork | 未声明，需单独确认 |
| [copilot-usage-portal](https://github.com/turbo998/copilot-usage-portal) | specialist | 未声明，需单独确认 |
| [brightdata-webiq-demos](https://github.com/turbo998/brightdata-webiq-demos) | specialist | 未声明，需单独确认 |
| [copilot-multi-agent-dashboard](https://github.com/turbo998/copilot-multi-agent-dashboard) | specialist | 未声明，需单独确认 |
| [world-cup-sweepstake](https://github.com/turbo998/world-cup-sweepstake) | specialist | 未声明，需单独确认 |
| [cowork-investment-assessment](https://github.com/turbo998/cowork-investment-assessment) | upstream fork | MIT |

### 发布与个人主页 · `portfolio-publication`

| Repository | Role | License |
| --- | --- | --- |
| [turbo998.github.io](https://github.com/turbo998/turbo998.github.io) | primary entry | 未声明，需单独确认 |

## 维护检查单

- 新成果进入所属主仓库，跨仓只增加链接或标注来源版本的兼容快照。
- 启用可用的原生 Secret scanning、Push protection 与 Dependabot；功能不可用时不能宣称已经覆盖。
- 新增安全规范与 .gitignore 不能清除已提交文件、历史提交、附件或日志。
- 凭据泄露先撤销或轮换，再清理当前树与历史；审计证据不包含秘密原文。
