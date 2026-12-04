# Designer Skills — ALFA University College Adaptation

Adapted into a native **Google Antigravity** workspace plugin (`.agents/plugins/designer-skills/`) from [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills) (by MC Dean, MIT License).

## Architecture

To preserve fast agent startup and low prompt overhead, all **111 skills** and **34 workflow commands** are organized under **9 progressive-disclosure domain entry skills**:

- `designer-toolkit` — routing (`/start-here`), rationale, UX writing, token audits
- `visual-critique` — screen visual & UX review (`/critique-screen`, `/critique-ux`)
- `ui-design` — grids, typography scale, color systems, responsive audits, Gestalt principles
- `interaction-design` — forms, search UX, navigation patterns, states, cognitive laws
- `design-systems` — tokens, component specs, accessibility audits (WCAG AA), EN/BM localization
- `prototyping-testing` — heuristic evaluations, usability plans, parallel concept exploration
- `ux-strategy` — information architecture, content strategy, service blueprints, problem framing
- `design-ops` — QA checklists, developer handoff specs, design debt audits
- `design-research` — personas, journey maps, interviews, behavioural analytics

Each domain's `SKILL.md` links selectively to its full skill specs and command recipes inside `references/`.
