---
name: design-ops
description: Design operations — implementation QA checklists, developer handoff specs (`/handoff`), design debt audits, sprint planning (`/plan-sprint`), review workflows (`/setup-workflow`), and impact reporting. Activate when preparing release QA gates, auditing design drift, or scoping upcoming sprints on ALFA v3.
---

# Design Ops (ALFA Adapted)

Operational workflows, release QA checklists, and design-to-engineering handoff discipline aligned with ALFA's Cloudflare/Vinext deployment workflow.

## ALFA Context Mapping
- **QA & Debt Audits (`design-qa-checklist`, `design-debt-audit`)**: Pair visual reviews with `npx tsc --noEmit`, `npm run astryx -- doctor`, `npm run build`, and Playwright multi-viewport QA (`1440px`, `390px`, `360px`) covering zero overflow, CSP headers, and bilingual `/ms` parity.
- **Handoff Specs (`handoff-spec`)**: Specify token variables (`app/globals.css`), Astryx bindings, `HairlineFigure` plate surfaces, and API error/loading states before implementation.

## Workflow Commands (`references/commands/`)
- [`handoff`](./references/commands/handoff.md) · [`plan-sprint`](./references/commands/plan-sprint.md) · [`setup-workflow`](./references/commands/setup-workflow.md)

## Reference Skills (`references/skills/`)
- [`design-qa-checklist`](./references/skills/design-qa-checklist/SKILL.md) · [`design-debt-audit`](./references/skills/design-debt-audit/SKILL.md) · [`handoff-spec`](./references/skills/handoff-spec/SKILL.md)
- [`design-critique`](./references/skills/design-critique/SKILL.md) · [`design-review-process`](./references/skills/design-review-process/SKILL.md) · [`design-sprint-plan`](./references/skills/design-sprint-plan/SKILL.md)
- [`design-impact-reporting`](./references/skills/design-impact-reporting/SKILL.md) · [`team-workflow`](./references/skills/team-workflow/SKILL.md) · [`version-control-strategy`](./references/skills/version-control-strategy/SKILL.md)
