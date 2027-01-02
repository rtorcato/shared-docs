---
'@rtorcato/shared-docs': patch
---

On screens 720px wide and under, a wide table now scrolls inside its own box instead of pushing the whole page sideways, and the first column wraps. A table narrower than the screen no longer stretches to full width there. Sites get the fix by refreshing their copy of `theme.css` with `shared-docs init --update`.
