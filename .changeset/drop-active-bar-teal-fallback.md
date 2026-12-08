---
"@rtorcato/shared-docs": patch
---

fix(theme): drop the active sidebar link's accent bar and the teal dark-accent fallback. The active link keeps accent text, a soft fill and weight 600. `_jt-tokens.css` (`theme-tokens.css`) no longer sets `--ifm-color-primary` under `html[data-theme="dark"]`, so a site that declares its dark accent under plain `[data-theme="dark"]` no longer falls back to Docusaurus teal. `shared-docs init` now scaffolds `html[data-theme="dark"]`. Re-run `shared-docs init --update` to refresh `theme.css` and the tokens.
