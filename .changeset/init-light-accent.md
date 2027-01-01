---
"@rtorcato/shared-docs": patch
---

`shared-docs init` now writes the family entry's `lightAccent` as the light-mode accent when it has one, so a pale accent no longer lands on white. An existing `custom.css` is never overwritten: a site already scaffolded has to edit its light accent by hand.
