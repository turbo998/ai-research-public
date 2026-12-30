# AI companion architecture: memory, real-time voice, and proactive contact

[中文](README.md) · [Source manifest](evidence.json) · [Evidence limits](review.md) · 2026-12-30

**Start with correctable, deletable text memory. Add interruptible voice before proactive contact.** A companion interface, a memory platform, and a call runtime serve different layers. Choose them by data-plane and control-plane responsibilities rather than ranking them as equivalent products.

## Choose components by the problem they solve

| Question | Upstream documentation evidence | What it does not establish |
|---|---|---|
| Need an embodied interface? | AIRI documents desktop/web interaction, voice, and Live2D/VRM integration. | These functions do not necessarily operate together offline under one configuration. The code license does not license persona assets. |
| Need a real-time voice and avatar prototype? | Open-LLM-VTuber documents interactive voice and Live2D. Its README distinguishes resuming stored chat history from a temporarily removed long-term memory feature. | Chat history does not establish semantic retrieval, correction, or deletion. Live2D samples have separate terms. |
| Have a persona but need a call runtime? | Companion Voice Runtime describes multi-recognizer routing, typed correction of a voice turn, and cancellation of stale generation and synthesis. | Not every speech backend is local, and this analysis measured no latency. |
| Need persistent agent state? | Letta is a general-purpose reference for stateful agents and a self-hostable server. | Persistence does not deliver tenant isolation, deletion propagation, or portability by itself. |
| Need a reference for proactive calling? | Callhome describes quiet hours, do-not-disturb rules, and missed calls. | Its PolyForm Noncommercial 1.0.0 license does not grant ordinary commercial reuse. |

## Reference architecture: media can fail without losing user control

| Layer | Responsibility | Required contract |
|---|---|---|
| Data plane: conversation | Accept text or audio, retrieve relevant memory, and generate responses. | Classify egress for raw audio, transcripts, and model inputs separately. Routing changes must not silently change where data goes. |
| Data plane: playback | Decouple speech synthesis, playback, and rendering. | Carry a `turn_id` through streaming events. On interruption, cancel generation, clear synthesis and playback queues, and discard late chunks from the old turn. |
| Control plane: identity and data | Separate persona definitions, raw history, and corrected long-term memory. | Track each memory's provenance, owner, update time, and retention. Verify correction and deletion in indexes, summaries, and backups. |
| Control plane: proactive contact | Queue candidate notifications separately from their outbound connector. | Recheck consent, quiet hours, frequency limits, and deduplication at send time. Do not send if authorization is unknown. |

A locally running UI, self-hosted orchestration, and offline inference are distinct guarantees. Document egress for audio, transcripts, memory, and logs. Fall back to text when speech services fail; do not silently fail over to an unapproved provider.

## Prototype acceptance with synthetic replays

| Case | Observable pass condition |
|---|---|
| Barge-in | Measure from accepted interruption to audible stop. No stale speech plays afterward. Document the observation point and device instead of using model time-to-first-token as a proxy. |
| Memory correction, deletion, and restore | A corrected preference takes precedence; a deleted value cannot reappear from a summary, index, or supported export/restore path. |
| Consent changes after enqueue | Revocation or quiet hours prevent delivery. A retry does not send a duplicate. |
| Provider or egress failure | A failure is visible. The system falls back to text or stops without forwarding audio or memory to an unapproved endpoint. |

Reuse the same synthetic inputs across single-device text, voice interruption and fallback, and finally proactive delivery and cross-device migration. LoCoMo provides long-horizon memory scenarios, not tests of deletion, consent, barge-in, or user safety. No projects were installed, run, or measured for this analysis; it includes no performance, cost, or safety ratings.

**Attribution:** [Awesome AI Companion (DasterProkio, pinned Chinese README)](https://github.com/DasterProkio/awesome-ai-companion/blob/96031eabc0071ecf410f40e927497db797f6f457/README.zh-CN.md) is the CC BY 4.0 discovery catalog. This is an independently written selection and architecture synthesis; it does not reproduce catalog entries, images, datasets, model weights, or project code. Verify separate rights for code, models, voices, characters, and sample assets.
