# Emil Kowalski Skills Bridge Rules (ALFA University College v3)

When applying any skill from `emilkowalski-skills` in this workspace, anchor every decision in ALFA University College's Light Editorial Academic architecture and installed stack rather than generic templates or unrequested dependencies:

1. **Extend Existing Motion Tokens (`app/globals.css`)**:
   - Use ALFA's existing `--ease-state` and `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) for UI transitions instead of introducing competing parallel tokens. If drawer/sheet deceleration requires it, reuse or define `--ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`) cleanly in `app/globals.css`.
   - Enforce composite-only properties (`transform`, `opacity`, and subtle `clip-path`). Never ship `transition: all`, never animate `box-shadow`, `width`, `height` (outside true accordions), `margin`, or `padding`, and never start entrances from `scale(0)` (use `scale(0.95–0.97)` + `opacity: 0`).
   - Keep UI interactions under `300ms` (`100–160ms` `:active` press scale `0.97`, `150–250ms` dropdowns/controls), gate hover scale/motion inside `@media (hover: hover) and (pointer: fine)`, and ship `@media (prefers-reduced-motion: reduce)` with softer opacity/color transitions rather than jarring teleports.

2. **Keyboard & High-Frequency Restraint**:
   - Keyboard-initiated or 100+/day controls — especially `SearchCommandModal` (`Ctrl+K`) and keyboard tab/filter selection in `ProgrammesFinderView` — must respond instantaneously with **zero** open/close delay animation.

3. **Mobile-Native Web Baseline Without Breaking Light Theme**:
   - Preserve ALFA's strict `color-scheme: light` and `#FCFAFA` / `#FFFFFF` / `#F7F3F2` / `#2B2525` surfaces (`--bg-page`, `--bg-surface`, `--bg-surface-alt`, `--light-inverse-surface`). Do **not** add dark-mode `theme-color` tags or dark-mode overrides unless explicitly requested.
   - Apply mobile-native browser ergonomics directly in `app/layout.tsx`, `app/globals.css`, `MobileNavDrawer`, `MobileBottomBar`, `ProgrammesFinderView`, and `FormsAndLegalViews`: `-webkit-tap-highlight-color: transparent`, `16px` mobile input floor to prevent iOS auto-zoom (never `maximum-scale=1` or `user-scalable=no`), `touch-action: manipulation` on buttons/links, `overscroll-behavior: contain` on scrollable drawers/modals, `viewport-fit=cover` + `env(safe-area-inset-bottom)` padding on bottom bars/drawers, and `user-select: none` on controls only (never on body content, addresses, or registry codes).

4. **Installed Stack & Refine Existing Objects First**:
   - ALFA v3 runs React, Vinext/Vite, Tailwind CSS, `@astryxdesign/core`, `@lucasmarkes/hairline`, and `lucide-react` (`stroke-width: 1.5`). Do **not** install new runtime libraries (`motion`, `sonner`, `cmdk`, `base-ui`) from `pick-ui-library` / `ask-sonner` unless explicitly requested; refine `SiteHeader`, `MobileNavDrawer`, `MobileBottomBar`, `SearchCommandModal`, `ProgrammesFinderView`, `FormsAndLegalViews`, `AdmissionsViews`, and `HomeView` directly with CSS transitions, `@starting-style`, and WAAPI.

5. **ALFA `break-ui` Stress-Test Cases**:
   - Test UI against realistic Malaysian/international worst cases: long student names (`as per IC / Passport`), `64` programmes with long school names colliding against `MQA/PA` or `KPT` codes (`min-w-0` + `shrink-0`), bilingual `EN` vs longer `BM` (`/ms`) copy, `tabular-nums` alignment on fees/dates/codes (`DKU047(B)`, `+603 5631 9208`), empty search results, and 1-item filter states. Keep any dev-only `break-ui` or `prototype` toggles strictly out of production builds.

6. **Direct Execution Mode**:
   - When the user asks to apply, audit, or review ALFA files using any skill in this plugin, act directly on the workspace code rather than pausing on the upstream conversational `Initial Response` greeting.
