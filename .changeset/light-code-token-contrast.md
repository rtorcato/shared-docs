---
"@rtorcato/shared-docs": patch
---

`theme.css`: attribute names, class names and builtins in light-mode code blocks are now `#b80000`, `#1d6077` and `#005a9c`. The `vsLight` colours failed AA contrast on the code background or on highlighted lines. Sites pick this up by updating their copy of `theme.css`.
