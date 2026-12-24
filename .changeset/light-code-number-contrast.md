---
"@rtorcato/shared-docs": patch
---

`theme.css`: numbers, variables and diff insertions in light-mode code blocks are now `#046c47`. `vsLight`'s `#098658` failed AA contrast (4.24:1). Sites with their own `.token.number` / `.token.variable` override for this can remove it after updating `theme.css`.
