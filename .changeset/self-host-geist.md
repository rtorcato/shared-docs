---
'@rtorcato/shared-docs': patch
---

Self-host Geist instead of loading it from Google Fonts. The package now ships the Geist and Geist Mono woff2 files (latin subset) and an `@font-face` stylesheet; `theme-tokens.css` imports it instead of the Google Fonts URL. `shared-docs init` writes `_jt-fonts.css` and `fonts/*.woff2` next to `_jt-tokens.css` (`--update` refreshes them), so a re-sync can no longer bring the Google import back. The docs.torcato.dev landing and 404 pages use the same files.
