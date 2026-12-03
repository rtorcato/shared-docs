# @rtorcato/shared-docs

## 1.20.0

### Minor Changes

- 43f2867: Add print3d-ai to the family, and an `<AiSkills>` component listing the -ai skill repos.
- 70d88a3: Add `design-ai` to the project family.
- 3e81212: Add `@rtorcato/pentest` to the project family.
- b1a8917: Add `sound-ai` to the project family, with its icon in `<AiSkills>`.
- c694c6d: Add `video-ai` to the project family.
- 8db69d5: Add a sidebar horizontal-overflow guard and an opt-in `jt-sidebar-section` class to `theme.css`.

### Patch Changes

- 20aceb3: Family accents now match the live sites: design-ai is ink `#d4d4d8` and pentest is cyan `#22d3ee`.
- 11d3557: Fix the dark-mode docs sidebar rendering grey instead of navy: scope the dark surface-token selectors in `theme.css` and `theme-tokens.css` as `html[data-theme="dark"]` so they beat Infima's own rule. Header-comment examples updated to the working form. Light mode unchanged.
