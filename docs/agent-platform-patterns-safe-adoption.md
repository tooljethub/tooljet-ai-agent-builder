# Agent platform patterns — safe adoption notes (original)

Studied for ideas only; no code, text, or assets copied from any of
these projects. License facts checked 2026-12-21; re-read the upstream
LICENSE before any future reuse.

| Project | License | Safe for us | Never do |
|---|---|---|---|
| OpenClaw | MIT | Learn gateway + skills + channel-adapter patterns; MIT code may be reused only with copyright/license notice kept | Claim it as ours; run an autonomous agent with broad credentials without sandboxing |
| OpenShorts | MIT core, `cloud/` commercial | Learn moment-detection / caption / MCP-job ideas (see ai-video-clips-automation skill) | Copy or run the `cloud/` billing code |
| Chatwoot | MIT outside `enterprise/`; enterprise folder commercial | Learn shared-inbox, automation, help-center and human-handoff patterns; Community Edition is the only free self-host route | Use Captain/SSO/SLA/audit-log enterprise code in production without a paid license |
| Dify | Modified Apache-2.0 | Learn visual workflow, RAG, guardrail and test-prompt patterns for our own builder | Operate a multi-tenant Dify service or remove its logo/copyright without written authorization |
| Twenty CRM | AGPL-3.0 core, MIT SDK/UI packages, Enterprise files commercial | Learn custom-objects, views, workflows and API-first CRM ideas; apps via public APIs fall under its Application Exception | Modify Twenty core for a hosted service without offering source; use Enterprise-marked files without a subscription |

## Patterns applied to ToolJet AI Agent Builder (our own build)
1. **Skills as small units** (OpenClaw idea): one preset = one job,
   with explicit tools, limits, and a test prompt set.
2. **Workflow canvas thinking** (Dify idea): steps, guardrails and
   fallback answers are visible before publish; BYOK only, key never
   stored server-side, attachments browser-only.
3. **Human handoff** (Chatwoot idea): every agent preset includes an
   escalation path — collect name/contact, summarize, hand to a human;
   never pretend to be human.
4. **Structured lead objects** (Twenty idea): leads are records with
   fields (name, need, budget, status), not free-text chat dumps;
   export CSV/JSON for any CRM.
5. **Job/status API** (OpenShorts MCP idea): agent tests report
   queued/running/passed/failed so automation can verify, not guess.

## Website use
These patterns upgrade the free AI Agent Builder tool page
(tooljethub.com) and a future support inbox / lead inbox, without
hosting any restricted multi-tenant or enterprise code.
