# Migrating GitHub Copilot schedules from desktop to a Linux VM

[中文](README.md) · [Evidence](evidence.json) · [Verification limits](review.md) · 2026-12-28

**Finding: The VM can run Copilot CLI non-interactively, but it cannot directly take over a night coordinator bound to desktop sessions.** A CLI probe with no tools authorized returned the expected reply. No production timer or real job was deployed or verified.

| Local automation | Observed behavior | Migration decision |
|---|---|---|
| Nightly research coordinator | Every 10 minutes from 23:00 to 05:50 Beijing time, totaling 42 trigger slots per night; the task also defines a single closeout and a read-only audit window | Replace desktop parent/child messaging with a standalone VM job. Preserve the overnight cadence unless a single daily run is explicitly chosen. |
| One-time reminder | A single notification with no business-system updates | Keep the original scheduler; do not make it daily. |

Use a `systemd` timer and non-interactive Copilot CLI with an explicit `Asia/Shanghai` calendar, a restricted execution account, and a dedicated repository checkout. Persist job state outside the Copilot process and deduplicate closeout by Beijing business date. Logs and exit codes should distinguish no-ops, success, and failure. Catch-up must respect permitted execution and publication windows; retries must not repeat pushes.

The original prompt depends on desktop session state, message delivery, and Windows paths. Copying the prompt, database, or credentials cannot reproduce those dependencies; neither can Linux cron. Validate the real job, repository authorization, concurrency control, and execution after logout in a read-only or sandbox run before retiring the desktop schedule. Do not run two publishers during cutover.
