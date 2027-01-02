# @rtorcato/shared-docs

## 1.24.2

### Patch Changes

- 5c6fda4: `shared-docs init` now writes the family entry's `lightAccent` as the light-mode accent when it has one, so a pale accent no longer lands on white. An existing `custom.css` is never overwritten: a site already scaffolded has to edit its light accent by hand.
- e59a9f3: `theme.css`: attribute names, class names and builtins in light-mode code blocks are now `#b80000`, `#1d6077` and `#005a9c`. The `vsLight` colours failed AA contrast on the code background or on highlighted lines. Sites pick this up by updating their copy of `theme.css`.
- 5df4841: Short site names such as `py-common`, `go-common` and `js-common` are no longer cut off in the navbar at 390px.
- dc6306a: The docs-page theme no longer draws the `⌘K` / `Ctrl K` search hint over the search icon at 996px and below.
- 3288540: On screens 720px wide and under, a wide table now scrolls inside its own box instead of pushing the whole page sideways, and the first column wraps. A table narrower than the screen no longer stretches to full width there. Sites get the fix by refreshing their copy of `theme.css` with `shared-docs init --update`.

## 1.24.1

### Patch Changes

- 26d14b3: `CommandBlock` and `InstallTabs`: the copy button now takes taps over a 44px square. It looks the same as before.
- cce25ae: `theme.css`: numbers, variables and diff insertions in light-mode code blocks are now `#046c47`. `vsLight`'s `#098658` failed AA contrast (4.24:1). Sites with their own `.token.number` / `.token.variable` override for this can remove it after updating `theme.css`.

## 1.24.0

### Minor Changes

- bc3e39a: `InstallTabs` takes an `ecosystem` option (`'js'` default, `'gradle'`, `'go'`,
  `'python'`, `'rust'`) for Gradle, Go, Python and Rust install tabs, with optional
  `version`, `module` and `alias` props. File tabs (Gradle files, `go.mod`,
  `Cargo.toml`) show the file name and a copy button instead of the `$` prompt.
  With no `ecosystem` set it renders exactly the npm/pnpm/yarn/bun tabs as before.

## 1.23.1

### Patch Changes

- b4b93df: ai-common's light-mode accent is now `#9d3f93`, and light-mode code comments are
  `#4f5f53` in `theme.css`, so they stay above 4.5:1 on highlighted lines.

## 1.23.0

### Minor Changes

- e3cb0f9: Add the five pre-v1 -common repos (android-common, ai-common, py-common, go-common, rust-common) to `FAMILY`, linked to GitHub. `FamilyMember` gains an optional `status: 'pre-v1'`, which the Sibling projects card shows beside its destination, and an optional `lightAccent` for the light-mode card title when an accent is too pale for AA on white (py-common's yellow).

## 1.22.0

### Minor Changes

- 3b201f8: `init` scaffolds a CLI docs page and homepage link when the package has a `bin`; `doctor` warns when a CLI page is missing, a review page is outside a Review sidebar section, or a review page has no image. The docs-site structure rules are in the README.

## 1.21.3

### Patch Changes

- 24d17ba: Thin, token-coloured scrollbars in `assets/theme.css` for the page, sidebar, table of contents, code blocks and panels (`scrollbar-width: thin`, `--jt-border` thumb, `--jt-muted` on hover, `::-webkit-scrollbar` fallback for Safari).

## 1.21.2

### Patch Changes

- 181255e: fix(theme): drop the active sidebar link's accent bar and the teal dark-accent fallback. The active link keeps accent text, a soft fill and weight 600. `_jt-tokens.css` (`theme-tokens.css`) no longer sets `--ifm-color-primary` under `html[data-theme="dark"]`, so a site that declares its dark accent under plain `[data-theme="dark"]` no longer falls back to Docusaurus teal. `shared-docs init` now scaffolds `html[data-theme="dark"]`. Re-run `shared-docs init --update` to refresh `theme.css` and the tokens.

## 1.21.1

### Patch Changes

- e1b2b3e: Self-host Geist instead of loading it from Google Fonts. The package now ships the Geist and Geist Mono woff2 files (latin subset) and an `@font-face` stylesheet; `theme-tokens.css` imports it instead of the Google Fonts URL. `shared-docs init` writes `_jt-fonts.css` and `fonts/*.woff2` next to `_jt-tokens.css` (`--update` refreshes them), so a re-sync can no longer bring the Google import back. The docs.torcato.dev landing and 404 pages use the same files.

## 1.21.0

### Minor Changes

- 7847775: The docs-page layout. New `Pills`, `FeatureGrid` / `FeatureCard` and `NextSteps` components, plus `fetchMonthlyDownloads` at `@rtorcato/shared-docs/npm`. The Docusaurus plugin now adds a code block bar for titled blocks, a TOC help card (also on pages with no headings) and a `⌘K` / `Ctrl K` search hint. New `versionChip()` and `footerAbout()` config helpers. `theme.css` adds accent admonitions, line-number and highlighted-line styling, the sidebar active-link bar, and the footer about and two-column Projects columns.

### Patch Changes

- 6fb3ddf: `init --update` no longer overwrites `scripts/sync-changelog.mjs` in a Changesets repo (detected by a `.changeset/` directory) with the semantic-release variant.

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
