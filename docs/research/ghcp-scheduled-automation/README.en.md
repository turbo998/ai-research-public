# Migrating GitHub Copilot schedules from desktop to a Linux VM

[中文](README.md) · [Evidence](evidence.json) · [Verification limits](review.md) · 2026-12-28

**Finding: The VM can run Copilot CLI non-interactively, but it cannot directly take over a night coordinator bound to desktop sessions.** A CLI probe with no tools authorized returned the expected reply. No production timer or real job was deployed or verified.

| Desktop Automations panel | Observed behavior | Migration decision |
|---|---|---|
| 7 daily repository jobs | Six at 23:00 and one at midnight, Beijing time | Isolate checkouts by repository and start read-only; serialize writes to shared publication targets. |
| 3 weekly jobs | One on Monday and two on Friday; one has a title that implies it runs daily | Respect configured cadence; defer tasks with business-system write access. |
| 2 cron jobs | Night coordinator every 30 minutes from 23:00 to 06:30 (16 slots); a separate monthly backup | Replace desktop messaging with persisted state; leave the backup on its source scheduler for now. |

All 12 panel tasks were enabled. The two separate session-level schedules (a ten-minute overnight job and a one-time reminder) are outside the panel inventory.

Use a `systemd` timer and non-interactive Copilot CLI with an explicit `Asia/Shanghai` calendar, a restricted execution account, and a dedicated repository checkout. Persist job state outside the Copilot process and deduplicate closeout by Beijing business date. Logs and exit codes should distinguish no-ops, success, and failure. Catch-up must respect permitted execution and publication windows; retries must not repeat pushes.

The original prompt depends on desktop session state, message delivery, and Windows paths. Copying the prompt, database, or credentials cannot reproduce those dependencies; neither can Linux cron. Validate the real job, repository authorization, concurrency control, and execution after logout in a read-only or sandbox run before retiring the desktop schedule. Do not run two publishers during cutover.
