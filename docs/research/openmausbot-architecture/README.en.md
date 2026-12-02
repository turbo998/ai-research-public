# OpenMausBot Deep Architecture Audit: Local-First Multi-Agent Control Plane, ACP Drivers, Per-Turn `bubblewrap` Bot Box & Adoption Roadmap

> 🌐 **Language / 语言切换**: **[🇬🇧 English Edition (README.en.md)](README.en.md)** | **[🇨🇳 中文完整版 (README.md)](README.md)** · **[📚 Research Index](../index.en.md)** · **[🧾 Source Evidence Ledger (evidence.json)](evidence.json)**
>
> **Audit Baseline**: [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot) · Version `v0.1.192` · Commit [`b210c07`](https://github.com/milind-soni/OpenMausBot/commit/b210c07d0e8d588122c064cf8bd76b9e02bf7765) (`2026-12-02`) · `29,874` Stars / `4,255` Forks · `Apache-2.0`

---

## 1. Executive Summary

**OpenMausBot** is one of the most engineering-complete open-source alternatives to **Grok Bot, Meta Muse, OpenAI dots, and Cue by Manus**. Rather than a thin chat wrapper, it implements a **single-core, four-topology multi-agent runtime harness** with crisp control-plane/data-plane separation:

| Dimension | Verified Architectural Facts (Pinned to Commit `b210c07`) | Engineering Significance |
|---|---|---|
| **Control Plane & Topologies** | Single TypeScript 7 / Node `>=24` harness (`server/`) bound strictly to `127.0.0.1`, serving Electron 43 desktop, self-hosted VPS, enterprise fleet, and Fly.io cloud deployments | Eliminates desktop/server code drift while keeping the core control plane off public interfaces |
| **Multi-Engine Driver Plane** | **3 native CLI drivers** (Claude Code with multi-account & warm prestart, Codex CLI, Pi) + **14+ ACP-over-stdio drivers** (GitHub Copilot CLI, Grok, Cursor, Kiro, Devin, OpenCode, etc.) + zero-code `customAcp` | Replaces fragile terminal stdout scraping with structured **ACP (Agent Client Protocol)**; explicitly strips `GH_TOKEN`, `GITHUB_TOKEN`, and `COPILOT_ALLOW_ALL` so approval authority stays in the harness |
| **4-Tier Computer / VM & Micro-Sandbox** | Host control (`@trycua/cua-driver`) + host-lending to VPS (`shared_computer`) + local Docker/Podman desktop VM (`4 GiB / 2 vCPU` + `noVNC`) + Cloud/BYO-VPS + **per-turn `bubblewrap` Bot Box (`~5 ms` / `~3 MB`)** | Moves isolation down from coarse host/container boundaries to **every single agent turn**, pairing namespace isolation with an **Egress Gate** that blocks `169.254.169.254` cloud metadata endpoints |
| **Live Voice & Spoken Approvals** | Half-duplex Take Turns + full-duplex Live Call (OpenAI / Azure `gpt-live-1`), **decoupled voice frontend vs. worker bot**, `30s` quiet progress heartbeat, and **deterministic spoken approval parsing** | Prevents the voice model from fabricating background progress; rejects filler words (`okay` / `好的` / `可以`) and suppresses echo during assistant playback |
| **Sub-300ms Routing & Cross-Verification** | `server/decider/` integrates Clef/Clairic, TypeSafe Jev (`0.6` calibrated threshold), or custom System-One endpoints; built-in Nib+Vera **3-round Writer/Checker cross-model loop** | Handles auto-room speaker selection and inbox triage under `300 ms`, failing open cleanly to the room lead on timeout |

![OpenMausBot v0.1.192 Reference Architecture Overview](assets/openmausbot-architecture-overview.svg)

---

## 2. Control Plane & Data Plane Topology

From an AI Solution Architect perspective, OpenMausBot's strongest design choice is cleanly separating **client access surfaces**, **harness orchestration**, **structured engine drivers**, and **egress-gated turn sandboxes**:

```mermaid
flowchart TB
  subgraph Clients["1. Client Surfaces & Remote Access"]
    EL["Electron 43 Desktop\nx-openmausbot-desktop-owner"]
    IOS["iOS Companion Thin Client\nLAN / Tailscale / CF Tunnel"]
    VOICE["Live Call Voice Frontend\nOpenAI / Azure gpt-live-1"]
  end

  subgraph ControlPlane["2. Harness Control Plane (127.0.0.1 · Node >=24 · TS7)"]
    COMP["Companion Sidecar\nDefault-Deny Allowlist · SHA-256 Token"]
    ORCH["Bots / Threads (3 concurrent) / Rooms\nWriter-Checker 3-Round Verification"]
    DEC["Fast Decision Router (<300ms)\nClef / Clairic / Jev (p>=0.6)"]
    MEM["SQLite messages.db + DuckDB\nPer-Bot Plain-Text Memory & Skills"]
    VAULT["Write-Only Vault (AES-256-GCM)\n1Password SDK + Origin-Locked fill_login"]
  end

  subgraph Drivers["3. Multi-Agent Engine & ACP Driver Plane (server/drivers/)"]
    NAT["Native Drivers: Claude Code (multi-acct/warm)\nCodex CLI · Pi"]
    ACP["ACP over stdio: Copilot CLI (stripped env)\nGrok · Cursor · Kiro · Devin · customAcp"]
  end

  subgraph DataPlane["4. 4-Tier Compute + Per-Turn bubblewrap Bot Box"]
    BBOX["Per-Turn bubblewrap Bot Box (~5ms / ~3MB)\nPID/Net NS · seccomp · Credential Masking\nEgress Gate blocks 169.254.169.254"]
    VM["Tier 1-3 Compute Targets\nHost CUA / Lend to VPS / Local Docker VM / BYO-VPS noVNC / USB ADB"]
  end

  EL --> ORCH
  IOS --> COMP --> ORCH
  VOICE <-->|"Normal task msgs + 30s quiet pulse\nDeterministic spoken approval guard"| ORCH
  ORCH <--> DEC
  ORCH <--> MEM
  ORCH <--> VAULT
  ORCH --> NAT & ACP
  NAT & ACP -->|"Harness Gate: /api/internal/*\nPer-Turn Capability Bearer"| BBOX --> VM
```

---

## 3. Architecture & Selection FAQ (First-Principles Q&A)

### Q1: Why does OpenMausBot standardize 14+ engines on ACP instead of wrapping raw CLI PTY streams?

- **Failure mode of naive PTY scraping**: Parsing ANSI escape sequences, progress spinners, and interactive confirmation prompts across rapidly evolving agent CLIs is brittle; a single upstream string change silently breaks approval gating.
- **OpenMausBot's approach (`providers-index.mdx` / `providers-custom-acp.mdx`)**:
  1. Reserves bespoke native drivers only for **Claude Code** (multi-account config dirs, hooks, warm prestart), **Codex CLI**, and **Pi**.
  2. Connects **GitHub Copilot CLI** (`@github/copilot` ACP mode), Grok CLI, Cursor Agent, Kiro, Devin, OpenCode, and others over **ACP over stdio**, while exposing declarative **`customAcp`** entries in `config.json`.
  3. **Critical security invariant**: The Copilot ACP driver **explicitly strips `GH_TOKEN`, `GITHUB_TOKEN`, and `COPILOT_ALLOW_ALL`** from the child environment while surfacing premium-request multipliers in UI—ensuring agents cannot bypass harness approval boundaries.

### Q2: How is the "virtual machine for bots" structured, and why is a `bubblewrap` Bot Box still required alongside Docker VMs?

OpenMausBot avoids forcing a single heavyweight VM model by offering a **four-tier compute abstraction** (`computers/` and `docs/bot-box.md`):

| Tier | Runtime Stack | Resource / Overhead Profile | Primary Problem Solved | Security Boundary Limit |
|---|---|---|---|---|
| **Tier 1 · Host & Lend** | `@trycua/cua-driver` (`0.45.4`) + `shared_computer` + USB Android ADB | Zero extra VM overhead; `timeout_seconds` process-tree kill | Operate local desktop/IDE or lend a Windows/Mac screen to a remote VPS; control physical Android via ADBKeyBoard | Opt-in macOS & Ubuntu Xorg only (Wayland disabled #345); shares host credentials |
| **Tier 2 · Local VM** | Docker / rootless Podman Linux desktop + `noVNC` | Default `4 GiB RAM / 2 vCPU`, renewable lease, per-bot isolation (`maxInstances`) | Durable per-bot workspace and isolated browser profile without polluting the user's host OS | Does not automatically isolate cross-engine credentials or cloud metadata probes |
| **Tier 3 · Cloud / BYO-VPS** | Managed Boat desktop or hardened SSH Docker on x86_64 Linux | Live `noVNC` stream + 1-click Take Control | 24/7 remote GUI/browser automation accessible across devices | Still requires network egress filtering against IMDS and RFC1918 probing |
| **Tier 4 · Per-Turn Bot Box** | `server/bot-box/` unprivileged Linux **`bubblewrap`** sandbox | **`~5 ms` startup / `~3 MB` memory** | Isolates **every single engine turn, shell command, and MCP server** from harness state, sibling credentials, and cloud IMDS | Linux namespace/seccomp dependent (ideal for Linux VPS and cloud homes) |

**Key takeaway**: Docker VMs isolate a bot from the *user's laptop*, whereas **`bubblewrap` Bot Box isolates a prompt-injected turn from the harness control plane, sibling engine credentials, and cloud metadata APIs**.

### Q3: What five deterministic controls make `bubblewrap` Bot Box production-grade on Cloud VMs?

Per `.oss-scanner/threat_model.md` and `docs/bot-box.md`, enabling Bot Box enforces five non-probabilistic controls on every turn:

1. **Ephemeral empty `~/.openmausbot`**: Hides `messages.db`, `config.json`, and other bots' state completely from child processes.
2. **Cross-engine credential masking (`sign-in-masks.ts`)**: Masks all non-active engine authentication files as empty read-only placeholders so a compromised turn on Engine A cannot exfiltrate credentials for Engine B.
3. **Egress Gate (`127.0.0.1:3128` HTTP CONNECT + browser SOCKS5)**: Combined with network namespace isolation, denies loopback, LAN/RFC1918 private ranges, link-local, and **cloud IMDS endpoints (`169.254.169.254`, `fd00:ec2::254`, `100.100.100.200`, `fc00::/7`)**.
4. **Harness Gate per-turn capability token**: Permits only `/api/internal/*` with a scoped per-turn bearer token; all other harness routes return `403`.
5. **Symlink-race-free cleanup (`server/cache-sweep/`)**: Uses `O_NOFOLLOW` and `/proc/self/fd` pinned file descriptors to eliminate TOCTOU symlink-traversal attacks during cache cleanup.

> ⚠️ **Critical Azure Managed Identity Warning**: On any 24/7 Azure VM using Managed Identity for keyless Azure OpenAI access, running an unsandboxed coding agent on the same host exposes `http://169.254.169.254/metadata/identity/oauth2/token` to indirect prompt injection. Enforcing a **Bot Box + Egress Gate** is mandatory so only the trusted hub process can mint Managed Identity tokens.

### Q4: How does OpenMausBot prevent Live Call voice hallucinations and accidental spoken approvals?

In full-duplex voice agent orchestration (`voice-and-memory.mdx`), OpenMausBot solves two classic production failure modes:

1. **Decoupled Voice Frontend vs. Execution Bot**: The realtime voice model (OpenAI GPT-Live or **Azure OpenAI `gpt-live-1`**) acts strictly as a first-person conversational proxy. Real work is dispatched as normal messages (`via call`) to the bot's actual Claude/Copilot thread.
2. **30-Second Quiet Progress Heartbeat**: While the worker engine executes, the harness injects silent progress notes every `30s` into the live voice session so the voice layer reports ground truth instead of hallucinating completion.
3. **Deterministic Spoken Approval Guard**: Privileged approvals are parsed deterministically by the harness—accepting only explicit `yes`/`no` (or Chinese `同意`/`拒绝`), rejecting ambiguous fillers (`okay`, `好的`, `可以`), and ignoring audio captured while the voice model is speaking to prevent acoustic self-approval.

### Q5: How does it protect secrets without exposing plaintext passwords to LLMs?

- **Write-only AES-256-GCM Vault + `@1password/sdk` (`0.5.0`)**: Secrets cannot be read back in plaintext by the UI or the agent.
- **Origin-locked `fill_login`**: Credentials are injected directly into the bot's managed browser only when the active URL matches the exact stored origin—never exposed to LLM context and never typed blindly onto raw VNC screens.
- **Zero-loopback browser trust**: Even on `127.0.0.1`, the server rejects browser `Sec-Fetch-*` headers and untrusted WebSocket `Origin` values, closing localhost CSRF vectors.

### Q6: Where does OpenMausBot excel vs. fall short in multi-agent collaboration?

- **Strengths**: Rich organizational primitives (up to `3` concurrent threads/bot, clean rewind, shared rooms with Chief of Staff & `stop @Bot`, cross-provider second opinions, **Nib+Vera 3-round Writer/Checker** verification) and **sub-300ms decision routing** via Cloudflare Workers AI Clef/Clairic or calibrated TypeSafe Jev (`0.6` threshold) with fail-open fallback.
- **Gaps**:
  - **Memory is primarily per-bot plain-text files** + SQLite chat transcripts rather than a structured cross-agent 3-tier shared memory graph with deterministic handoff packets.
  - **Mobile companion is iOS-first** (thin client via default-deny `companion` sidecar); Android support focuses on **USB ADB remote control** of a physical phone rather than a native Android command-center client.

---

## 4. Architecture Comparison Matrix

| Dimension | **OpenMausBot (`v0.1.192`)** | **Grok Bot / Muse / dots / Cue** | **SRW Teaming (Live Azure SG VM)** |
|---|---|---|---|
| **License & Sovereignty** | `Apache-2.0`, local-first / self-hosted | Closed SaaS, vendor-hosted telemetry | Fully self-owned on Singapore Azure VM |
| **Client Surfaces** | Electron desktop + **iOS thin client** (Android focused on ADB target) | Vendor-locked web/mobile apps | **Native Windows + Android Flutter App** |
| **Multi-Agent Drivers** | **17+ engines** (Claude/Codex/Pi + **14+ ACP** incl. Copilot + `customAcp`) | Single-vendor closed runtime | Claude Code + GitHub Copilot (**upgrade to ACP**) |
| **Cross-Agent Shared Memory** | ★★☆☆☆ (Per-bot plain-text memory + room chat) | ★★★☆☆ (Opaque cloud memory) | ★★★★★ (**3-Tier SQLite+FTS5+Vector + MCP + Handoff Compiler**) |
| **Realtime Voice** | Take Turns + Live Call (OpenAI / Azure `gpt-live-1`), **30s pulse + strict approval guard** | Native commercial voice | **Azure OpenAI `gpt-realtime-2` GA v1 (WebRTC + WSS)** live |
| **Sandbox & IMDS Security** | ★★★★★ (**4-tier compute + `bubblewrap` Bot Box + Egress Gate**) | Vendor-managed black-box sandbox | ★★☆☆☆ (**P0 priority: add Bot Box + IMDS block**) |
| **Fast Routing & Verification** | `<300ms` Decider (Clef/Jev) + 3-round Writer/Checker | Internal vendor routing | Voice hub routing (**P2: add fast decider + cross-model verify**) |

---

## 5. Prioritized Adoption Checklist for SRW Teaming (P0 / P1 / P2)

### 🔴 P0 (Immediate Security Baseline)
- [ ] **Deploy `bubblewrap` Bot Box + Azure IMDS Egress Gate on `vm-srw-teaming-sg`**: Wrap every Claude Code / Copilot CLI turn and MCP subprocess in unprivileged `bwrap`, mount an isolated `HOME` hiding `/srv/srw/.env` and `srw_teaming.db`, mask sibling engine auth files, and block `169.254.169.254` + RFC1918 + unauthorized loopback ports via network namespace + egress proxy.

### 🟠 P1 (High-ROI Protocol & Voice Hardening)
- [ ] **Adopt ACP (`copilot acp`) + `customAcp` plugin registry**: Replace raw CLI output parsing and strip `GH_TOKEN`, `GITHUB_TOKEN`, and `COPILOT_ALLOW_ALL` at spawn time so SRW Hub enforces every privileged action.
- [ ] **Harden `realtime_gateway.py`**: Add a `30s` silent progress heartbeat for long-running background tasks plus a deterministic spoken approval parser (accepting explicit `yes`/`no` / `同意`/`拒绝`, rejecting filler words, and gating audio input during playback).

### 🟡 P2 (Capability Expansion)
- [ ] **On-demand containerized Linux desktop (`noVNC`)**: Spin up isolated `4 GiB / 2 vCPU` Docker GUI sandboxes on demand for browser/desktop automation with Take Control inside Flutter.
- [ ] **Sub-300ms Decision Router & Cross-Model Writer/Checker**: Route incoming tasks across Claude Code and GitHub Copilot via a calibrated decision model (`Decision-1` / `OpenAI Decisions` / `Jev`), and enable up to 3 rounds of cross-provider code verification.

### 🟢 Preserve SRW Teaming's Differentiators
1. **Native Windows + Android Flutter control plane** (filling OpenMausBot's native Android client gap).
2. **3-Tier Cross-Agent Shared Memory + MCP + Handoff Compiler** (stronger long-horizon cross-agent continuity than per-bot text files).
3. **24/7 Singapore Azure VM with keyless Managed Identity** (enterprise-grade once paired with P0 IMDS egress isolation).

---

## 6. Pinned Sources & Related Research

- Upstream repository: [`milind-soni/OpenMausBot`](https://github.com/milind-soni/OpenMausBot) (`b210c07d0e8d588122c064cf8bd76b9e02bf7765`, `v0.1.192`, `Apache-2.0`)
- Verified primary documents: `DESIGN.md`, `package.json`, `docs/bot-box.md`, `docs/decision-model.md`, `.oss-scanner/threat_model.md`, `apps/docs/content/docs/concepts/voice-and-memory.mdx`, `apps/docs/content/docs/providers/custom-acp.mdx`, `apps/docs/content/docs/computers/local-vm.mdx`, `apps/docs/content/docs/security/permissions.mdx`
- Related monographs: [Personal Agents 5-Product Comparison](../personal-agents/README.en.md) · [OpenAI Decisions vs. Microsoft Decision-1 Routing Benchmark](../openai-decisions-vs-decision-1-routing-benchmark/README.en.md) · [Google Self-Improving Agent Harnesses](../google-self-improving-harnesses/README.en.md)
