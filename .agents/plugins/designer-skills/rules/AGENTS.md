# Designer Skills Bridge Rules (ALFA University College v3)

When using any skill from `designer-skills` in this workspace, always anchor decisions in ALFA University College's live architecture instead of generic templates:

1. **Refine Existing Objects First**: Improve already-rendered Stitch modules (`HomeView`, `ProgrammesFinderView`, `ProgrammeDetailView`, `SchoolsView`, `AdmissionsViews`, `FormsAndLegalViews`, `SiteHeader`, `MobileNavDrawer`, `MobileBottomBar`) rather than inventing detached showcase cards or extra chrome.
2. **Design System Tokens (`app/globals.css`)**:
   - Preserve ALFA's Light Editorial Academic palette (`--bg-page: #FCFAFA`, `--bg-surface: #FFFFFF`, `--bg-surface-alt: #F7F3F2`, `--light-inverse-surface: #2B2525`, `--light-primary: #8F0016`, `--light-tertiary: #00496B`). Do not invent a dark theme unless explicitly requested.
   - Maintain `Playfair` (500–600 headings), `Alata` (interface/body), and `Source Code Pro` (`tabular-nums` registry codes/dates/figures).
   - Enforce the `4px` spacing/height scale (`36/40/44/48px`), `1.5` `lucide-react` strokes, `--ease-state` (`cubic-bezier(0.22, 1, 0.36, 1)`), `.alfa-eyebrow`, `.alfa-caption`, `.alfa-kbd`, and nested radii (`4–8px` tags/controls inside `12–16px` cards).
3. **Component & Visual Ecosystem**:
   - Respect `Astryx` (`@astryxdesign/core`) tokens/layers when building new structured modules.
   - Embed `@lucasmarkes/hairline` via `HairlineFigure` (`src/components/ui/HairlineShowcase.tsx`) seamlessly inside existing surfaces (`surface="card" | "alt" | "page"`).
   - Apply `@heydamir/unslop` Polish principles (zero gradients/glows, zero italics in captions, zero `...` ellipsis placeholders, zero generic claims).
4. **Factual & Bilingual Compliance**: Support EN (`/`) and BM (`/ms`) via `src/lib/i18n.ts`. Preserve exact institutional facts (`DKU047(B)`, `64` programmes, `8` schools, MQA/KPT codes, EMGS requirements, PTPTN/EPF, hosted Billplz handoff, PDPA 2010).
5. **Progressive Disclosure**: Read the relevant domain `SKILL.md` first, then open only the needed `references/skills/<name>/SKILL.md` or `references/commands/<cmd>.md`.
