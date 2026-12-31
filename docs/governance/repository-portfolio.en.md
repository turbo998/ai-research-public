# Repository catalog and maintenance boundaries

[简体中文](repository-portfolio.md)

Only public repositories are listed. Private inventory and privacy findings are deliberately excluded. Consolidating navigation is not a claim that code has been migrated; existing URLs, history, and upstream licenses are preserved.

2027-01-01 · **59 public repositories**. Preserve existing `portfolio-*` navigation
topics and add engineering-domain tags without changing visibility or licensing.

## Current verification and consolidation decisions

The owner inventory contains 76 repositories. Hosting metadata was read for all of them.
The initial default-branch scan covered 68,082 supported text files, including cross-repository
copies: 70 repositories covered the selected text types, while six large repositories were
limited to at most 600 selected files each. Binary files, unsupported types and files above
2 MiB are excluded from this count. These are coverage counts, not unique-file counts or
a guarantee of no disclosure. The `claude-code` repository was accessible in this round.

Git path/blob comparisons establish the following boundaries:

| Repository pair | Identical same-path files | Different same-path files | Decision |
| --- | --- | --- | --- |
| data-lab / microsoft-fabric-learning-plan | 1,880 | 6 | data-lab owns experiments; keep curriculum separately and treat shared material as pinned snapshots until all inbound links are mapped. |
| ai-infra-lab / ai-infra-research | 9 | 5 | Keep distinct: 1,864 and 9,430 paths are unique to their respective repositories. |
| Azure-Infra-Lab / ai-infra-research | 2 | 4 | Link workshop orchestration to research; do not merge repositories by name. |
| FDE-on-GitHub-Copilot-Practice-Book / fde-engineering-playbook | 2 | 3 | Keep the practice book and implementation playbook distinct; resolve provenance and licensing before code migration. |

Current Git blob comparisons reconfirmed the same-path counts for all four pairs above.
Consolidation still means one maintenance entry plus independently versioned products
and compatibility snapshots, not repository deletion or provenance-history rewrites.
The newly included `azure-foundry-fabric-monitoring` belongs to cloud foundations and
FinOps. Domain topics, merged-branch deletion and Dependabot security updates are enabled;
native secret scanning and push protection are also enabled.

**Historical governance record, 2026-12-25:** Domain tags were verified after 50 topic updates. Existing topics were preserved.
Four repositories with no workflows had broad Actions defaults narrowed to read-only
without workflow PR approval. The `hypercomputer-training-jobs` default branch now
disallows force pushes and deletion. No repositories were deleted, archived,
relicensed, made public, or force-pushed.

Private incident details are intentionally not published here. Confirmed runtime
exposure was addressed in its private source repository, with an index-based guard
and a source-only exporter replacing automatic raw-state copying. Credential
revocation and historical cleanup remain separate owner-controlled incident steps.

### Coverage limits and remaining work

Binary, oversized and unsupported files, and unselected text in large repositories, were
not exhaustively content-audited. Historical
commits, non-default branches, wiki histories, release attachments, Actions artifacts
and live Pages outputs were not exhaustively examined. Third-party attribution and
licenses were preserved; absent licenses were not replaced with invented grants.
Dependency alerts require separate severity/reachability triage, not blind bulk
updates. Zero open provider secret alerts is not evidence of zero exposure.

Dependency locks should use publicly reproducible official sources. Migration requires
per-package version and integrity verification. Official npm registry access failed with
a TLS handshake error in this round, so unverified mirror URLs were not blindly replaced.
Dependabot findings require severity, reachability and compatibility triage; enabling
automatic security updates does not mean the alert backlog is resolved.

## 先看哪里 / Start here

| Domain | Primary entry | Maintenance boundary |
| --- | --- | --- |
| AI 基础设施 / AI infrastructure | [ai-infra-research](https://github.com/turbo998/ai-infra-research) | ai-infra-lab retains platform architecture and executable sizing; Azure-Infra-Lab retains workshop orchestration. |
| 数据平台 / Data platforms | [data-lab](https://github.com/turbo998/data-lab) | Keep the learning sequence in microsoft-fabric-learning-plan and Mirroring specifications separate. Treat workshop copies as snapshots. |
| Agent 工程 / Agent engineering | [Agent-Harness-Engineering-on-Azure-and-GitHub-Copilot](https://github.com/turbo998/Agent-Harness-Engineering-on-Azure-and-GitHub-Copilot) | Separate methodology, FDE playbooks, runtime plugins, and product demos; sharing Copilot is not a reason to merge them. |
| 语音 / Voice | [voice-agent-lab](https://github.com/turbo998/voice-agent-lab) | Use the lab as the experiment entry; version contact-center, accessibility, and installable GPT Live products independently. |
| 研究与评测 / Research and benchmarks | [ai-research-public](https://github.com/turbo998/ai-research-public) | Use public research as the index; benchmark-harness-engineering owns evaluation contracts, runners, and reproducible experiments. |
| 视觉与游戏 / Visual and games | [ai-gaming-lab](https://github.com/turbo998/ai-gaming-lab) | Link independent demos; do not combine product source, generated assets, and workspace runtime state. |
| 云基础 / Cloud foundations | [Azure-Infra-Lab](https://github.com/turbo998/Azure-Infra-Lab) | Separate workshop navigation from deployment examples; retain distinct API and operations scopes for Azure-FAQ and azure-openai-faq. |

## Consolidation and deduplication gates

Git blob SHA comparison found identical Data Lab content in cross-repository snapshots. Maintenance entry points are consolidated first, rather than deleting mirrors, archiving repositories, or rewriting history.

1. Use data-lab as the data-platform experiment entry; retain the curriculum in microsoft-fabric-learning-plan. Azure-Infra-Lab/workshops/data-lab is a compatibility snapshot, not an independently evolving implementation.
2. Before physical migration, verify provenance, licenses, links, tests, CI, deployment, and downstream references file by file. Preserve old-to-new entry mappings; name similarity alone never justifies deleting a repository.
3. Keep upstream forks distinct from original work. An absent LICENSE is not permission to relicense code.
4. Publish only explicitly public-safe deliverables; do not automatically copy an entire private repository or backup into a public destination.

## Public repository directory

### AI infrastructure · `portfolio-ai-infrastructure`

| Repository | Role | License |
| --- | --- | --- |
| [ai-infra-research](https://github.com/turbo998/ai-infra-research) | primary entry | not declared; review required |
| [ai-infra-lab](https://github.com/turbo998/ai-infra-lab) | specialist | not declared; review required |
| [Large-MoE-Precision-and-Deployment-Guide](https://github.com/turbo998/Large-MoE-Precision-and-Deployment-Guide) | specialist | not declared; review required |
| [hypercomputer-training-jobs](https://github.com/turbo998/hypercomputer-training-jobs) | upstream fork | not declared; review required |

### Data platforms · `portfolio-data-platforms`

| Repository | Role | License |
| --- | --- | --- |
| [data-lab](https://github.com/turbo998/data-lab) | primary entry | not declared; review required |
| [microsoft-fabric-learning-plan](https://github.com/turbo998/microsoft-fabric-learning-plan) | specialist | MIT |
| [fabric-mirroring-directlake-agent-demo](https://github.com/turbo998/fabric-mirroring-directlake-agent-demo) | specialist | MIT |

### Agent engineering and workshops · `portfolio-agent-engineering`

| Repository | Role | License |
| --- | --- | --- |
| [Agent-Harness-Engineering-on-Azure-and-GitHub-Copilot](https://github.com/turbo998/Agent-Harness-Engineering-on-Azure-and-GitHub-Copilot) | primary entry | not declared; review required |
| [Chorus-GitHub-Copilot](https://github.com/turbo998/Chorus-GitHub-Copilot) | specialist | MIT |
| [agentic-commerce-lab](https://github.com/turbo998/agentic-commerce-lab) | specialist | not declared; review required |
| [hermes-foundry-memory-plugin](https://github.com/turbo998/hermes-foundry-memory-plugin) | specialist | MIT |
| [hermes-azure-files-plugin](https://github.com/turbo998/hermes-azure-files-plugin) | specialist | MIT |
| [Superpowers-on-GitHub-Copilot](https://github.com/turbo998/Superpowers-on-GitHub-Copilot) | specialist | MIT |
| [azure-sa-skills](https://github.com/turbo998/azure-sa-skills) | specialist | not declared; review required |
| [Copilot-HVE-Engineering-Workshop](https://github.com/turbo998/Copilot-HVE-Engineering-Workshop) | specialist | MIT |
| [copilot-byok-foundry-demo](https://github.com/turbo998/copilot-byok-foundry-demo) | specialist | not declared; review required |
| [FDE-on-GitHub-Copilot-Practice-Book](https://github.com/turbo998/FDE-on-GitHub-Copilot-Practice-Book) | specialist | NOASSERTION |
| [fde-engineering-playbook](https://github.com/turbo998/fde-engineering-playbook) | specialist | MIT |
| [openclaw-on-azure](https://github.com/turbo998/openclaw-on-azure) | specialist | not declared; review required |
| [hermes-on-azure](https://github.com/turbo998/hermes-on-azure) | specialist | MIT |
| [ZCode](https://github.com/turbo998/ZCode) | upstream fork | Apache-2.0 |
| [hermes-agent](https://github.com/turbo998/hermes-agent) | upstream fork | MIT |
| [rea](https://github.com/turbo998/rea) | upstream fork | MIT |
| [Chorus](https://github.com/turbo998/Chorus) | upstream fork | AGPL-3.0 |
| [claude-code](https://github.com/turbo998/claude-code) | upstream fork | not declared; review required |
| [drawio-architecture-skill](https://github.com/turbo998/drawio-architecture-skill) | upstream fork | MIT |

### Voice and multimodal · `portfolio-voice-multimodal`

| Repository | Role | License |
| --- | --- | --- |
| [voice-agent-lab](https://github.com/turbo998/voice-agent-lab) | primary entry | MIT |
| [gpt-live-1-demo](https://github.com/turbo998/gpt-live-1-demo) | upstream fork | MIT |
| [AzureVoicePlayground](https://github.com/turbo998/AzureVoicePlayground) | upstream fork | not declared; review required |
| [contact-center-on-gpt-realtime](https://github.com/turbo998/contact-center-on-gpt-realtime) | specialist | MIT |
| [qupeiyin-ghcp-demo](https://github.com/turbo998/qupeiyin-ghcp-demo) | specialist | not declared; review required |
| [azure-speech-diarization-poc](https://github.com/turbo998/azure-speech-diarization-poc) | specialist | not declared; review required |
| [gpt-realtime-2-vision-companion](https://github.com/turbo998/gpt-realtime-2-vision-companion) | specialist | MIT |

### Research, benchmarks and learning · `portfolio-research-benchmarks`

| Repository | Role | License |
| --- | --- | --- |
| [ai-research-public](https://github.com/turbo998/ai-research-public) | primary entry | not declared; review required |
| [AIPC-Decision-Model-Finetune](https://github.com/turbo998/AIPC-Decision-Model-Finetune) | specialist | not declared; review required |
| [benchmark-harness-engineering](https://github.com/turbo998/benchmark-harness-engineering) | specialist | MIT |
| [copilot-benchmark](https://github.com/turbo998/copilot-benchmark) | upstream fork | not declared; review required |
| [model-router](https://github.com/turbo998/model-router) | upstream fork | not declared; review required |
| [test-copilot-asr-benchmarking](https://github.com/turbo998/test-copilot-asr-benchmarking) | upstream fork | not declared; review required |
| [vibe-coding-notes](https://github.com/turbo998/vibe-coding-notes) | specialist | not declared; review required |
| [david-share](https://github.com/turbo998/david-share) | upstream fork | MIT |

### Visual generation and games · `portfolio-visual-gaming`

| Repository | Role | License |
| --- | --- | --- |
| [ai-gaming-lab](https://github.com/turbo998/ai-gaming-lab) | primary entry | MIT |
| [scrap-swarm](https://github.com/turbo998/scrap-swarm) | specialist | not declared; review required |
| [tomageddon](https://github.com/turbo998/tomageddon) | upstream fork | MIT |
| [MoneyPrinterTurbo](https://github.com/turbo998/MoneyPrinterTurbo) | upstream fork | MIT |

### Security and operations · `portfolio-security-operations`

| Repository | Role | License |
| --- | --- | --- |
| [turnstile](https://github.com/turbo998/turnstile) | upstream fork | MIT |

### Cloud foundations and FinOps · `portfolio-cloud-foundations`

| Repository | Role | License |
| --- | --- | --- |
| [Azure-Infra-Lab](https://github.com/turbo998/Azure-Infra-Lab) | primary entry | not declared; review required |
| [Azure-Foundry-Quick-Start](https://github.com/turbo998/Azure-Foundry-Quick-Start) | specialist | not declared; review required |
| [Azure-FAQ](https://github.com/turbo998/Azure-FAQ) | specialist | not declared; review required |
| [azure-openai-faq](https://github.com/turbo998/azure-openai-faq) | specialist | MIT |
| [azure-foundry-fabric-monitoring](https://github.com/turbo998/azure-foundry-fabric-monitoring) | upstream fork | not declared; review required |

### Applications and tools · `portfolio-application-demos`

| Repository | Role | License |
| --- | --- | --- |
| [Vibe-Trading](https://github.com/turbo998/Vibe-Trading) | upstream fork | MIT |
| [tokenusagealert](https://github.com/turbo998/tokenusagealert) | upstream fork | not declared; review required |
| [copilot-usage-portal](https://github.com/turbo998/copilot-usage-portal) | specialist | not declared; review required |
| [brightdata-webiq-demos](https://github.com/turbo998/brightdata-webiq-demos) | specialist | not declared; review required |
| [copilot-multi-agent-dashboard](https://github.com/turbo998/copilot-multi-agent-dashboard) | specialist | not declared; review required |
| [world-cup-sweepstake](https://github.com/turbo998/world-cup-sweepstake) | specialist | not declared; review required |
| [cowork-investment-assessment](https://github.com/turbo998/cowork-investment-assessment) | upstream fork | MIT |

### Publication and homepage · `portfolio-publication`

| Repository | Role | License |
| --- | --- | --- |
| [turbo998.github.io](https://github.com/turbo998/turbo998.github.io) | primary entry | not declared; review required |

## Maintenance checklist

- Put new work in its owning repository; use links or explicitly versioned compatibility snapshots elsewhere.
- Use native secret scanning, push protection, and Dependabot where available; unavailable features are not coverage.
- A security policy or .gitignore does not remove tracked files, historical commits, attachments, or logs.
- Revoke or rotate exposed credentials before cleaning the working tree and history; evidence must not reproduce secrets.
