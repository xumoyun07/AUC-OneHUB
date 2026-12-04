# AGENTS.md

Project-specific guidance for AI coding agents.

<!-- ASTRYX:START -->
Astryx v0.7.17 · 174 components
CLI: run every command as `npx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then Tailwind utilities backed by tokens. No raw hex/px.
- THEMES: palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app (`editor set <name> spacing tight`), never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page: `editor how "<ask>"` names the `set … --on <part>` line. No app yet: `astryx experimental theme preview app <dir>` makes a starter app that shows the theme. To make or change a theme (colors, fonts, corners, spacing, a look from a picture), prefer the experimental theme editor over hand-written theme files: `astryx experimental theme editor new <name> --like neutral`, then `editor set <name> <thing> <value>` or `editor how "<what you want>"`; wire it with `astryx theme add <name>`; after each change look at it with `astryx experimental theme editor show <name> --png` (takes pictures of real components) and open the PNGs it writes; a theme change is not done until you have looked at the pictures. In code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any style={{…}}, raw <div>/<span>, imported .css/@apply, or hardcoded/arbitrary value (bg-[#fff], p-[13px]) with the component or a token-backed utility.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->

## ALFA Hairline Integration Standard (Current & Future Modules)
- Always embed `@lucasmarkes/hairline` figures via `HairlineFigure` (`src/components/ui/HairlineShowcase.tsx`) **directly inside already-existing cards, banners, steppers, empty states, confirmation states, or section headers**.
- Match the parent background (`surface="card" | "alt" | "page"`) so opaque isometric plates blend seamlessly with zero visible box seams.
- Bind `intensity` / `figure` to interactive state when inside tabs, steppers, or filter panels (e.g., qualification level tabs, Local/International toggle, application wizard steps).
- **Never** create separate standalone bordered Hairline showcase cards or generic telemetry badges (`[rest]`, `[tile 2]`), and keep photography primary on photo-led cards (`Hero`, top 4 schools, news photos, leadership portraits).

## ALFA Unslop Polish Standard (Current & Future Modules)
Adapted from [heydamir/unslop](https://github.com/heydamir/unslop) (Damir Sokolovsky `@heydamir`, CC BY 4.0) for ALFA University College's existing Stitch modules:
- **Chrome & Surfaces**: Keep `--bg-page` (`#FCFAFA`), `--bg-surface` (`#FFFFFF`), `--bg-surface-alt` (`#F7F3F2`), and `--light-inverse-surface` (`#2B2525`) intact without hue gradients, glows, or hardcoded hex classes in TSX; use `.alfa-eyebrow` above major page titles instead of floating pill capsules.
- **Typography & Copy**: Keep `Playfair` display headings at `font-semibold` / `font-medium` (`500–600`, never `700+`), replace `italic` captions/meta with `.alfa-caption`, enforce `tabular-nums` on figures/dates/codes, and write direct labels/placeholders without trailing `...` ellipses.
- **4px Grid & Nested Radii**: Keep controls, line-heights, and card gaps on the 4px rhythm (`36 / 40 / 44 / 48px`, `min-h-[44px]` touch targets); match tag/filter radii (`4–8px`) to card corners (`12–16px`) rather than pill overload; use `.alfa-kbd` for real shortcuts inside existing search controls.
- **Icons & Motion**: Keep one icon family (`lucide-react`, global `1.5` stroke in `@layer base`) with uniform icon column spacing, and use `--ease-state` (`cubic-bezier(0.22, 1, 0.36, 1)`) for purposeful surface/color/transform transitions only.
