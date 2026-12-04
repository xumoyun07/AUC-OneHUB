---
name: designer-toolkit
description: Designer utilities and workflow router (`/start-here`), design rationale, UX writing, token audits, system adoption, case studies, and presentations for ALFA University College. Activate when unsure which design workflow applies or when crafting UX microcopy, written rationale, or token compliance reviews.
---

# Designer Toolkit (ALFA Adapted)

Essential utilities plus the `/start-here` workflow router. Adapted for `z:\AUC Platform\website v3` (`src/lib/i18n.ts`, `app/globals.css`, `AGENTS.md`).

## ALFA Context Mapping
- **UX Writing (`ux-writing`)**: Audit EN & BM strings in `src/lib/i18n.ts` — keep direct labels, zero trailing `...` ellipses, factual MQA/EMGS terminology, and clear empty/error states.
- **Token Audits (`design-token-audit`)**: Check `src/` `.tsx` files for raw hex (`#8F0016` etc.), arbitrary pixels off the `4px` scale, or bypassed CSS custom properties defined in `app/globals.css`.
- **Rationale & System Adoption (`design-rationale`, `design-system-adoption`)**: Document concrete Stitch + Astryx + Hairline + Unslop decisions cleanly inside PR/artifact summaries or `AGENTS.md`.

## Workflow Commands (`references/commands/`)
- [`start-here`](./references/commands/start-here.md) — Diagnose stage and route to the right skill/command
- [`write-rationale`](./references/commands/write-rationale.md) — Defend design trade-offs against user and institutional goals
- [`write-case-study`](./references/commands/write-case-study.md) — Structure design case studies
- [`build-presentation`](./references/commands/build-presentation.md) — Frame stakeholder presentations

## Reference Skills (`references/skills/`)
- [`ux-writing`](./references/skills/ux-writing/SKILL.md)
- [`design-token-audit`](./references/skills/design-token-audit/SKILL.md)
- [`design-rationale`](./references/skills/design-rationale/SKILL.md)
- [`design-system-adoption`](./references/skills/design-system-adoption/SKILL.md)
- [`design-negotiation`](./references/skills/design-negotiation/SKILL.md)
- [`case-study`](./references/skills/case-study/SKILL.md)
- [`presentation-deck`](./references/skills/presentation-deck/SKILL.md)
