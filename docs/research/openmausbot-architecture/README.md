# OpenMausBot 深度架构研究：本地优先多 Agent 控制平面、ACP 驱动层、`bubblewrap` Bot Box 与 SRW Teaming 落地指南

> 🌐 **Language / 语言切换**: **[🇨🇳 中文完整版 (README.md)](README.md)** | **[🇬🇧 English Edition (README.en.md)](README.en.md)** · **[📚 返回专题总索引](../index.md)** · **[🧾 源码证据账本 (evidence.json)](evidence.json)**
>
> **审计基线**：[`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot) · 版本 `v0.1.192` · Commit [`b210c07`](https://github.com/milind-soni/OpenMausBot/commit/b210c07d0e8d588122c064cf8bd76b9e02bf7765)（`2026-12-02`）· `29,874` Stars / `4,255` Forks · `Apache-2.0`

---

## 一、核心结论（Executive Summary）

**OpenMausBot** 是目前开源社区成熟度最高的 **Grok Bot / Meta Muse / OpenAI dots / Cue by Manus** 开源替代方案之一。它并非简单的套壳聊天客户端，而是一套经过高强度工程打磨的**单核四拓扑多智能体运行时承载层（Multi-Agent Harness）**：

| 维度 | 核心架构事实（均已锁定源码 Commit `b210c07` 核验） | 工程意义 |
|---|---|---|
| **控制平面与部署拓扑** | 单套 TypeScript 7 / Node `>=24` Harness（`server/`），严格仅绑定 `127.0.0.1`，支撑 Electron 43 桌面、自托管 VPS、企业车队与 Fly.io 云端四套拓扑 | 消除桌面版与服务器版双套逻辑分叉；控制面零公网裸奔 |
| **多引擎接入层** | **3 个原生 CLI 驱动**（Claude Code 多账号+预热、Codex CLI、Pi）+ **14+ 个 ACP-over-stdio 驱动**（含 GitHub Copilot CLI、Grok、Cursor、Kiro、Devin、OpenCode 等）+ 零代码 `customAcp` | 统一用 **ACP（Agent Client Protocol）** 替代脆弱的终端 stdout 抓取；启动 Copilot 时主动剥离 `GH_TOKEN` / `COPILOT_ALLOW_ALL`，确保审批权留在 Harness |
| **四级电脑/VM 与微沙箱** | 本机控制（`@trycua/cua-driver`）+ 借出本机给 VPS（`shared_computer`）+ 本地 Docker/Podman 桌面 VM（`4 GiB / 2 vCPU` + `noVNC`）+ 云桌面/BYO-VPS + **单轮 `bubblewrap` Bot Box（`~5 ms` / `~3 MB`）** | 把“安全隔离”从整机粗粒度下沉到**每轮 Agent Turn**；内置 **Egress Gate** 直接拦截 `169.254.169.254` 云元数据服务与私网探测 |
| **实时语音与语音审批** | 半双工 Take Turns + 全双工 Live Call（OpenAI / Azure `gpt-live-1`），**语音前端与执行 Bot 解耦**，30 秒静默进度心跳 + **确定性口语审批解析器** | 语音模型不会虚构任务进展；审批拒绝“好的/可以/okay”等口水词，且忽略播报期间的回声误触发 |
| **亚 300ms 决策路由与交叉核验** | `server/decider/` 接入 Clef/Clairic、TypeSafe Jev（概率阈值 `0.6`）或自定义 System-One 端点；内置 Nib+Vera **Writer/Checker 跨模型 3 轮核验** | 自动房间选人、收件箱分诊与算力档位切换全部低于 `300 ms`，且故障自动 fail-open 至房间主控 Bot |

![OpenMausBot v0.1.192 Reference Architecture Overview](assets/openmausbot-architecture-overview.svg)

---

## 二、全栈控制面与数据面拓扑（Architecture Topology）

OpenMausBot 最值得 AI Solution Architect 借鉴的设计，是**把“交互入口”、“编排控制面”、“Agent 引擎协议层”与“带出站网关的隔离执行面”彻底解耦**：

```mermaid
flowchart TB
  subgraph Clients["1. 客户端与远程接入面"]
    EL["Electron 43 桌面端\nx-openmausbot-desktop-owner"]
    IOS["iOS Companion 瘦客户端\nLAN / Tailscale / CF Tunnel"]
    VOICE["Live Call 实时语音前端\nOpenAI / Azure gpt-live-1"]
  end

  subgraph ControlPlane["2. Harness 控制平面 (127.0.0.1 · Node >=24 · TS7)"]
    COMP["Companion Sidecar\n默认拒绝白名单 · SHA-256 Token"]
    ORCH["Bots / Threads (3并发) / Rooms\nWriter-Checker 3轮交叉校验"]
    DEC["Fast Decision Router (<300ms)\nClef / Clairic / Jev (p>=0.6)"]
    MEM["SQLite messages.db + DuckDB\n单 Bot 明文 Memory & Skills"]
    VAULT["只写 Vault (AES-256-GCM)\n1Password SDK + origin-locked fill_login"]
  end

  subgraph Drivers["3. 多智能体引擎驱动层 (server/drivers/)"]
    NAT["原生驱动: Claude Code (多账号/预热)\nCodex CLI · Pi"]
    ACP["ACP over stdio: Copilot CLI (剥离Token)\nGrok · Cursor · Kiro · Devin · customAcp"]
  end

  subgraph DataPlane["4. 四级计算面 + 单轮 bubblewrap Bot Box"]
    BBOX["Per-Turn bubblewrap Bot Box (~5ms / ~3MB)\nPID/Net NS · seccomp · 凭证掩码\nEgress Gate 阻断 169.254.169.254"]
    VM["Tier 1-3 计算环境\n本机 CUA / 借出给VPS / 本地 Docker VM / BYO-VPS noVNC / USB ADB"]
  end

  EL --> ORCH
  IOS --> COMP --> ORCH
  VOICE <-->|"转发普通消息 + 30s 静默心跳\n确定性口语审批解析"| ORCH
  ORCH <--> DEC
  ORCH <--> MEM
  ORCH <--> VAULT
  ORCH --> NAT & ACP
  NAT & ACP -->|"Harness Gate: /api/internal/*\n单轮 Capability Bearer"| BBOX --> VM
```

---

## 三、架构选型与原理解析 FAQ（First-Principles Q&A）

### Q1：为什么 OpenMausBot 对 GitHub Copilot 等 14+ 引擎优先采用 ACP，而不是直接包一层 PTY 抓终端输出？

- **朴素方案的失效点**：通过伪终端（PTY）解析不同 CLI 的 ANSI 颜色流、Spinner 和交互式确认提示，极其脆弱——只要上游 CLI 改了一行输出文案，正则解析和审批拦截就会静默失效。
- **OpenMausBot 的解法（`providers-index.mdx` / `providers-custom-acp.mdx`）**：
  1. 仅对深度依赖专有 Hook / 多账号隔离 / 进程预热的 **Claude Code、Codex CLI、Pi** 维护原生驱动。
  2. 对 **GitHub Copilot CLI**（`@github/copilot` ACP 模式）、Grok CLI、Cursor Agent、Kiro、Devin、OpenCode 等 14+ 引擎统一走 **ACP over stdio** 结构化协议，并开放零代码 `customAcp` 配置块，让任何支持 ACP 的 CLI 在 `config.json` 声明后即插即用。
  3. **关键安全细节**：在拉起 Copilot CLI 时，驱动层会**显式剥离 `GH_TOKEN`、`GITHUB_TOKEN` 与 `COPILOT_ALLOW_ALL` 环境变量**，同时透传 Premium Request 倍率显示。这防止了 Agent 绕过 Harness 审批网关直接执行无确认的高危 GitHub 操作。

### Q2：“给 Bot 配一台虚拟机”到底分哪几层？为什么有了 Docker VM 还需要 `bubblewrap` Bot Box？

很多团队把“给 Agent 配一台虚拟机”误解为单选一个重型云桌面。OpenMausBot 在 `computers/` 与 `docs/bot-box.md` 中给出了**四级按需计算抽象**，每一层解决不同的隔离问题：

| 层级 | 载体与技术栈 | 资源与延迟特征 | 解决的核心问题 | 安全局限 |
|---|---|---|---|---|
| **Tier 1 · 本机 & 借出** | `@trycua/cua-driver` (`0.45.4`) + `shared_computer` + Android USB ADB | 零额外算力；`timeout_seconds` 整树查杀 | 直接操作个人桌面、本地开发库或把 Windows/Mac 桌面临时借给远端 VPS；通过 ADBKeyBoard 操控真机安卓 | 仅支持 macOS 与 Ubuntu Xorg（禁 Wayland #345），共享宿主机文件与凭证面 |
| **Tier 2 · 本地 VM** | Docker / rootless Podman Linux 桌面容器 + `noVNC` | 默认 `4 GiB RAM / 2 vCPU`，可续租 Lease，每 Bot 独立实例（上限 `maxInstances`） | 为每个 Bot 提供持久化工作区与独立浏览器 Profile，不污染宿主机环境 | 若容器内多引擎共享目录，仍可能发生横向凭证读取；root 映射需 `no-new-privileges` |
| **Tier 3 · 云桌面 / BYO-VPS** | Boat 托管桌面或自有 x86_64 Linux Docker SSH 主机 | 实时 `noVNC` 预览 + 一键 Take Control | 7×24 在线重度浏览器/桌面任务与跨设备访问 | 网络侧仍可能探测云厂商元数据（IMDS）或内网 |
| **Tier 4 · 单轮 Bot Box** | `server/bot-box/` 非特权 Linux **`bubblewrap`** 微沙箱 | **`~5 ms` 启动 / `~3 MB` 内存开销** | **每次 Agent Turn、Shell 与 MCP 调用独立入盒**：空私有 `~/.openmausbot`、跨引擎凭证掩码、Egress Gate 与 Harness Gate | 依赖 Linux 命名空间与 seccomp（云端主控 VM 与 Linux 容器天然适配） |

**核心洞察**：Docker VM 解决的是“Bot 与用户宿主机隔离”，而 **`bubblewrap` Bot Box 解决的是“单轮被提示词注入（Prompt Injection）的 Agent 与 Harness 控制面/其他引擎凭证/云元数据服务（IMDS）隔离”**。

### Q3：`bubblewrap` Bot Box 的五道硬隔离防线是如何落地的？（云端 Azure VM 必读）

根据 `.oss-scanner/threat_model.md` 与 `docs/bot-box.md`，当云端模式或 `OMB_BOT_BOX=1` 开启时，每一轮执行被强行施加五道确定性约束：

1. **私有空主目录 + 隐藏控制面状态**：挂载全新的私有 `~/.openmausbot`，彻底隐藏宿主机的 `messages.db`、`config.json` 与其他 Bot 的记忆文件。
2. **跨引擎凭证掩码（`sign-in-masks.ts`）**：当本轮运行 Claude Code 时，所有其他引擎（如 Codex、Copilot、Grok）的认证文件都会被绑定挂载为空只读占位文件，阻断跨引擎凭证窃取。
3. **Egress Gate 强制出站代理（`127.0.0.1:3128` HTTP CONNECT + 浏览器 SOCKS5）**：配合网络命名空间，阻断所有对环回地址、局域网私网（`10/8`、`172.16/12`、`192.168/16`）、链路本地及**三大云元数据地址（AWS/Azure `169.254.169.254`、AWS IPv6 `fd00:ec2::254`、阿里云 `100.100.100.200`、`fc00::/7`）**的访问。
4. **Harness Gate 单轮能力令牌**：沙箱内进程仅允许携带单轮短命 Capability Bearer 访问 `/api/internal/*`，其他所有 Harness 管理端点一律返回 `403`。
5. **零符号链接竞态清理（`server/cache-sweep/`）**：使用 `O_NOFOLLOW` 与 `/proc/self/fd` 目录描述符清理临时缓存，防止恶意 Agent 利用符号链接竞态（TOCTOU）诱导清理进程误删或覆盖宿主文件。

> ⚠️ **对部署在 Azure VM（尤其是开启 Managed Identity 的 VM）的重大安全警示**：如果一台 24/7 云端 VM 同时承载 Agent 执行与 Managed Identity 免密调用 Azure OpenAI，而未对 Agent 子进程施加 `169.254.169.254` 网络封锁，一旦 Agent 在读取外部网页/仓库时遭遇间接提示词注入，攻击者仅需执行一条 `curl -H Metadata:true http://169.254.169.254/metadata/identity/oauth2/token...` 即可直接窃取整台 VM 的 Entra ID Token！OpenMausBot 的 **Bot Box + Egress Gate** 正是根治此风险的标准工程答案。

### Q4：OpenMausBot 如何处理 Live Call 实时语音的“胡编进展”与“口语误审批”？

在实时全双工语音控制多 Agent 场景中，有两个臭名昭著的工程坑：**语音模型假装后台已完成任务**，以及**用户随口一句“好的/okay”或扬声器回声意外放行高危命令**。OpenMausBot（`voice-and-memory.mdx`）用三项精巧设计解决：

1. **语音前端与后台执行 Bot 彻底解耦**：Live 语音模型（支持 OpenAI GPT-Live 与 **Azure OpenAI `gpt-live-1`**）仅以第一人称充当“前台对话代表”；所有真实任务均以普通消息（标注 `via call`）派发给后台真实的 Claude/Copilot 引擎线程。
2. **30 秒静默进度脉冲（Quiet Progress Notes）**：后台线程执行期间，Harness 每 `30s` 向实时语音会话注入一条静默结构化进度摘要。语音模型始终掌握真实进展，不再因等待空白而编造结果。
3. **Harness 侧确定性口语审批守卫**：高危工具审批不交给语音大模型自行判断，而是由 Harness 侧的确定性解析器校验——**仅接受明确表态（英文 `yes` / `no`，中文 `同意` / `拒绝`）**，明确拒绝 `okay` / `好的` / `可以` 等敷衍口头禅，并**强制丢弃语音模型正在播报期间麦克风录到的音频**以防回声自批准。

### Q5：密码与凭证管理为什么不能把密钥放进环境变量或 System Prompt？

OpenMausBot 的安全模型（`security-perms.mdx` / `threat_model.md`）确立了三条“零明文暴露”原则：
- **只写 AES-256-GCM Vault + `@1password/sdk` (`0.5.0`)**：用户存入后 UI 与模型均不可读回明文。
- **源站锁定的 `fill_login` 自动填充**：密码仅在 Bot 专属受控浏览器中按精确 Origin 域名匹配后由 Harness 直接注入 DOM，**既不暴露给 LLM 上下文，也不允许在原始 VNC 屏幕上盲打**（防止跨站钓鱼表单套取密码）。
- **零环回浏览器信任（Zero-Loopback Browser Trust）**：即便监听在 `127.0.0.1`，Harness 依然拒绝携带浏览器 `Sec-Fetch-*` 头或未知 `Origin` 的跨站 WebSocket/HTTP 请求，防止用户本地浏览恶意网页时通过 localhost CSRF 接管控制面。

### Q6：多 Agent 协作与记忆模型有哪些亮点和明显短板？

- **亮点**：
  - **组织原语完备**：支持单 Bot 最多 `3` 并发 Thread（每 Thread 独立覆盖模型/计算环境，支持无脏 Provider Session 的 Rewind 回退）、多人/多 Bot 共享上下文房间（Chief of Staff 统筹、`stop @Bot` 暂停）、跨提供商二审（`list_models` + `start_thread`）以及 **Nib + Vera Writer/Checker 最多 3 轮交叉校验**。
  - **亚 300ms 决策路由（`server/decider/`）**：使用 Cloudflare Workers AI **Clef / Clairic**（10k Neurons/日免费额度）、**TypeSafe Jev**（校准概率 `0.6` 门槛）或自定义 System-One 决策模型处理 Auto 房间路由和收件箱分诊，不可用时自动 fail-open。
- **明显短板（对比专精跨 Agent 记忆的系统）**：
  - **记忆粒度偏单 Bot 明文文件**：OpenMausBot 的长期记忆主要以每个 Bot 目录下的可检视纯文本文件（Plain-text Memory）加 SQLite 聊天记录维护，**缺乏跨 Agent 的三层结构化共享记忆（工作集 + 语义检索 FTS5/向量 + 跨模型标准 Handoff 交接包）**。
  - **移动端偏 iOS 瘦客户端**：当前官方原生移动客户端以 iOS 为主（通过 Companion Sidecar 接入），Android 侧重点是 **USB ADB 被控端**（让 Agent 操作安卓手机），而非原生 Android 主控 App。

---

## 四、六方竞品与架构横向对比矩阵

| 对比维度 | **OpenMausBot (`v0.1.192`)** | **Grok Bot / Meta Muse / OpenAI dots / Cue** | **SRW Teaming（现网新加坡 Azure VM）** |
|---|---|---|---|
| **开源与数据主权** | `Apache-2.0`，本地优先，数据全留本机/自托管 | 闭源 SaaS，会话与动作日志托管于厂商云端 | 全自研开源，部署于自有 Azure 新加坡 VM |
| **端形态覆盖** | Electron 桌面（macOS/Win/Linux）+ **iOS 瘦客户端**（Android 主控弱，侧重 ADB 被控） | Web / iOS / Android 商业生态封闭客户端 | **Windows + Android 双端原生 Flutter App**（同源架构） |
| **多 Agent 引擎接入** | **17+ 引擎**（Claude/Codex/Pi 原生 + **14+ ACP** 含 Copilot CLI + `customAcp`） | 单厂商闭环模型与自有 Agent 运行时 | Claude Code + GitHub Copilot（当前 CLI 子进程模式，**建议升级 ACP**） |
| **跨 Agent 共享记忆** | ★★☆☆☆（单 Bot 明文记忆 + 房间共享聊天流） | ★★★☆☆（云端黑盒记忆，跨外部 Agent 不可互通） | ★★★★★（**3 层 SQLite+FTS5+Vector 共享记忆 + MCP + Handoff Compiler**） |
| **实时语音交互** | 半双工 + Live Call（OpenAI / Azure `gpt-live-1`），**解耦心跳 + 严格口语审批守卫** | 原生商业实时语音 | **Azure OpenAI `gpt-realtime-2` GA v1（WebRTC + WSS）**，已上线中文全双工 |
| **沙箱与云元数据安全** | ★★★★★（**4 级计算面 + 单轮 `bubblewrap` Bot Box + Egress Gate 封锁 IMDS**） | 厂商托管云沙箱（黑盒） | ★★☆☆☆（当前同 VM 进程运行，**P0 急需补齐 Bot Box + IMDS 隔离**） |
| **智能路由与交叉校验** | `<300ms` 决策路由（Clef/Jev）+ Nib/Vera 3 轮 Writer/Checker | 厂商内部隐藏路由 | 当前由语音控制面与任务路由调度（**P2 可引入低延迟决策路由与双模型交叉核验**） |

---

## 五、SRW Teaming 定向吸收与迭代路线图（P0 / P1 / P2 清单）

基于上述源码审计与我们已上线运行的 **SRW Teaming** 架构（Windows/Android Flutter + 24/7 新加坡 Azure VM + Managed Identity + `gpt-realtime-2` + 3 层共享记忆 MCP），给出无需推倒重来、收益最高的分阶段演进清单：

### 🔴 P0（立即落地 · 安全底线）：`bubblewrap` 单轮微沙箱 + Azure IMDS `169.254.169.254` 出站封锁
- [ ] 在 `vm-srw-teaming-sg` 上安装 `bubblewrap` (`bwrap`)，将每轮 Claude Code / GitHub Copilot CLI 与 MCP 工具执行包裹进非特权 `bwrap` 沙箱（`~5 ms` 额外延迟）。
- [ ] **物理隔离控制面机密**：沙箱内挂载隔离临时 `HOME`，严格禁止读取 `/srv/srw/.env`、`srw_teaming.db` 与其他引擎凭证目录（借鉴 `sign-in-masks.ts`）。
- [ ] **封锁 Azure IMDS（极其关键）**：对 Agent 执行进程启用独立网络命名空间或专用出站 HTTP/SOCKS 代理（借鉴 Egress Gate），强制拒绝访问 `169.254.169.254`、`127.0.0.1` 非授权端口及私网段，确保只有 SRW Hub 控制面本身能通过 Managed Identity 换取 Azure OpenAI Token。

### 🟠 P1（近期高价值 · 协议与语音可靠性）：ACP 驱动升级 + 确定性语音审批守卫
- [ ] **将 Copilot CLI 驱动升级为 ACP 模式**：替换原始 CLI 文本解析，启动子进程时主动剥离 `GH_TOKEN` / `GITHUB_TOKEN` / `COPILOT_ALLOW_ALL`，同时支持 `customAcp` 声明式接入 Codex / Cursor / OpenCode 等更多 Agent。
- [ ] **升级 `realtime_gateway.py` 语音交互护栏**：
  - 增加 **30 秒静默进度心跳**，把后台长任务的实时步进喂给 `gpt-realtime-2`，杜绝语音前台“猜进展”。
  - 增加 **Harness 侧确定性口语审批解析器**：高危命令仅接受明确“同意/拒绝”（`yes`/`no`），过滤“好的/可以/okay”并屏蔽 TTS 播放期间的麦克风回声输入。

### 🟡 P2（中期能力跃迁 · 算力与多 Agent 协作）：按需容器化电脑 + 亚 300ms 决策路由 + 交叉核验
- [ ] **为 SRW VM 增加按需 Docker Linux 桌面（`noVNC`）**：当任务需要浏览器/GUI 操作时动态拉起隔离容器（`4 GiB / 2 vCPU`），在 Windows/Android 客户端内嵌只读预览与 Take Control。
- [ ] **引入亚 300ms 决策路由与 Writer/Checker 闭环**：集成低延迟决策模型（如 `Microsoft Decision-1` / `OpenAI Decisions` / `Jev`）自动分流“派给 Claude 还是 Copilot”，并对关键代码改动开启 **Claude 编写 → Copilot 审校（最多 3 轮）** 的跨模型校验循环。

### 🟢 坚决保留 SRW Teaming 的核心差异化护城河
1. **原生 Windows + Android 双端 Flutter 客户端**：OpenMausBot 至今无成熟原生 Android 主控 App，而 SRW Teaming 已跑通双端安装包与 WebRTC/WSS 实时语音。
2. **三层跨 Agent 共享记忆（SQLite + FTS5 + Vector）+ MCP + Handoff Compiler**：这是 OpenMausBot 单 Bot 纯文本记忆所不具备的深层跨 Agent 长期任务交接能力。
3. **新加坡 Azure VM 24/7 + Managed Identity 无静态密钥 AI 认证**：配齐 P0 的 Bot Box 与 IMDS 隔离后，整体安全性与全天候可用性将显著超越常规开源自托管方案。

---

## 六、参考溯源（Pinned Citations）

- 上游仓库：[`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot)（Commit `b210c07d0e8d588122c064cf8bd76b9e02bf7765`，`v0.1.192`，`Apache-2.0`）
- 核心源码与规范文件：`DESIGN.md`、`package.json`、`docs/bot-box.md`、`docs/decision-model.md`、`.oss-scanner/threat_model.md`、`apps/docs/content/docs/concepts/voice-and-memory.mdx`、`apps/docs/content/docs/providers/custom-acp.mdx`、`apps/docs/content/docs/computers/local-vm.mdx`、`apps/docs/content/docs/security/permissions.mdx`
- 相关姊妹研究：[Personal Agents 五款个人智能体比较](../personal-agents/README.md) · [OpenAI Decisions vs Microsoft Decision-1 路由基准](../openai-decisions-vs-decision-1-routing-benchmark/README.md) · [Google 自进化 Agent Harness 研究](../google-self-improving-harnesses/README.zh-CN.md)
