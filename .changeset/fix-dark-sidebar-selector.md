---
"@rtorcato/shared-docs": patch
---

Fix the dark-mode docs sidebar rendering grey instead of navy: scope the dark surface-token selectors in `theme.css` and `theme-tokens.css` as `html[data-theme="dark"]` so they beat Infima's own rule. Header-comment examples updated to the working form. Light mode unchanged.
