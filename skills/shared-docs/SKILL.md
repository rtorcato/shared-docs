---
name: shared-docs
description: Use when wiring a docs site's navbar dropdown, footer, copyright line, "Sibling projects" grid, or docs-page layout (version/downloads pills, feature grid, next-steps cards) in a project that depends on @rtorcato/shared-docs, or when adding/editing a member of the @rtorcato sibling list. Covers the FAMILY data, the nav/footer builders (including `versionChip()` and `footerAbout()`), the Docusaurus components (including `Pills`, `FeatureGrid` and `NextSteps`) and their subpath imports, and the two intentional footguns in siblings() and label().
---

# Using @rtorcato/shared-docs

`@rtorcato/shared-docs` is the single source of truth for the `@rtorcato` open-source
projects — the list itself, plus framework-neutral nav/footer builders and five
Docusaurus React components (siblings, install/command blocks, and the docs-page layout: pills, feature grid, next steps). ESM-only, Node ≥22, React 18/19 as a peer dep.

Install: `pnpm add -D @rtorcato/shared-docs`

## Rules

1. **Never hard-code the sibling list in a consuming site.** Import `FAMILY`,
   `siblings()`, or `projectFamilyItems()` — a site that copies the array drifts the
   moment a package is added here.

2. **Pass the *exact* package name to `siblings()`.** It filters by `===` on `name`
   and returns the **full list unchanged** for a name not in `FAMILY`, so a typo
   makes a site silently render itself in its own sibling grid. Use
   `'@rtorcato/cf-common'`, not `'cf-common'`.

3. **The root export is framework-neutral; the components are Docusaurus-only.**
   `Siblings`, `AiSkills`, `UseWithAI` and `NextSteps` import `@docusaurus/Link` (`UseWithAI` also `@theme/CodeBlock`).
   In Fumadocs or any non-Docusaurus site use the data helpers and render your own
   markup. `InstallTabs`, `CommandBlock`, `Pills` and `FeatureGrid` are plain React and work anywhere. Adopt the docs-page layout (`Pills`, `FeatureGrid`, `NextSteps`) alongside `Siblings`, `AiSkills` and `UseWithAI` on a site's intro page.

4. **Import components from their subpath.** Each ships its own CSS module, imported
   by the component itself — there is no separate stylesheet to pull in.
   ```tsx
   // ✅ do
   import Siblings from '@rtorcato/shared-docs/components/Siblings'
   // ❌ don't — components are not re-exported from the root
   import { Siblings } from '@rtorcato/shared-docs'
   ```

5. **`copyright()` is evaluated at call time**, stamping the current year. Call it in
   the config, don't cache the string across a long-running process.

6. **Mockups never go in git.** They're hosted outside the repo. A repo doesn't
   commit mockup images or link to them, except the sign-off links DESIGN.md
   already uses. The other design rules (solid-fill controls, no default AI
   palette, wrapping `ThemedImage`, each product owning its colour) are in
   DESIGN.md.

## API — root export (`@rtorcato/shared-docs`)

| Export | Signature | Use |
|---|---|---|
| `FAMILY` | `FamilyMember[]` | the whole list, including the consuming site's own package |
| `siblings` | `(selfName: string) => FamilyMember[]` | the list minus one package — the landing-page grid |
| `projectFamilyItems` | `() => { label, href }[]` | nav-dropdown / footer link items |
| `label` | `(m: FamilyMember) => string` | short label; strips `@rtorcato/` **and nothing else** |
| `copyright` | `(builtWith?: string) => string` | footer line; defaults to `'Docusaurus'`, Fumadocs passes `copyright('Fumadocs')` |
| `GITHUB_PROFILE` | `string` | `https://github.com/rtorcato` |
| `aiSkills` | `() => FamilyMember[]` | the `group: 'ai'` entries, in `FAMILY` order — the -ai skill repos |
| `FamilyMember` | `{ name, tagline, href, dest: 'Docs' \| 'GitHub', accent, group?, short?, status?: 'pre-v1', lightAccent? }` | type only; `group: 'ai'` and `short` (a one-line tagline) are set on the -ai skill repos; `status: 'pre-v1'` on repos with no docs site or release yet (shown beside `dest`); `lightAccent` when the accent's 55% black mix misses AA on white |
| `FamilyLink` | `{ label, href }` | type only |

```ts
// docusaurus.config.ts
import { GITHUB_PROFILE, copyright, projectFamilyItems } from '@rtorcato/shared-docs'

const PROJECT_FAMILY = projectFamilyItems()

navbar: { items: [
  { type: 'dropdown', label: 'Projects', items: [
    { label: 'All on GitHub →', href: GITHUB_PROFILE },
    ...PROJECT_FAMILY,
  ] },
] },
footer: { links: [{ title: 'Projects', items: PROJECT_FAMILY }], copyright: copyright() },
```

## Back to torcato.dev

Every site adds the theme plugin and uses `footerCopyright()` (HTML, `← torcato.dev`
above the copyright) in place of `copyright()`; `HOME` is the link's single source.
The plugin adds the navbar breadcrumb and the mobile drawer's first row.

```ts
plugins: ['@rtorcato/shared-docs/docusaurus'],
themeConfig: { footer: { copyright: footerCopyright() } },
```

Don't hand-add the drawer row to a swizzled `Navbar/MobileSidebar/PrimaryMenu`; the plugin wraps the drawer layout.

## Components (Docusaurus)

Each is a **default** export on its own subpath.

| Subpath | Props | Renders |
|---|---|---|
| `/components/Siblings` | `{ self: string }` | the "Sibling projects" card grid, excluding `self` |
| `/components/InstallTabs` | `{ pkg: string, ecosystem?, version?, module?, alias? }` | install tabs with a copy button: npm/pnpm/yarn/bun by default, or Gradle, Go, Python or Rust via `ecosystem` |
| `/components/CommandBlock` | `{ commands: string[] }` | a stack of copyable command rows |
| `/components/AiSkills` | `{ self: string }` (package or short name) | the "Part of the -ai skills" row: one card per `group: 'ai'` entry, the site's own card highlighted |
| `/components/Pills` | `{ version, downloads?, license?, node?, format?, deps? }` | the meta-pill row under a docs page's lead: accent version pill, then `12.3k/month` downloads, licence, `Node >=22`, format, dependency count. Omit or pass `null` for `downloads` to hide that pill |
| `/components/FeatureGrid` | `{ children }`; `FeatureCard` (named export): `{ icon, title, children }` | two-column grid of feature cards (one column under 720px) that replaces an intro's bullet list. `icon` is a built-in lucide glyph name or your own node |
| `/components/NextSteps` | `{ items: { to, title, description?, icon? }[] }` | the "Next steps" link-card grid that closes a docs page; `icon` defaults to `book` |
| `/components/UseWithAI` | `{ repo, plugin, pkg?, agentsPath?, skill?, name?, blurb? }` | the "Use with AI" section — skills CLI, Claude Code plugin install, and AGENTS.md (from `pkg` in node_modules, or from the repo when `pkg` is omitted) |

```tsx
// src/pages/index.tsx
import InstallTabs from '@rtorcato/shared-docs/components/InstallTabs'
import Siblings from '@rtorcato/shared-docs/components/Siblings'

<InstallTabs pkg="@rtorcato/cf-common" />
<Siblings self="@rtorcato/cf-common" />
```

```tsx
import Pills from '@rtorcato/shared-docs/components/Pills'
import FeatureGrid, { FeatureCard } from '@rtorcato/shared-docs/components/FeatureGrid'
import NextSteps from '@rtorcato/shared-docs/components/NextSteps'

<Pills version="1.21.0" downloads={downloads} license="MIT" node=">=22" format="ESM" deps={0} />
<FeatureGrid><FeatureCard icon="book" title="Typed">Full types.</FeatureCard></FeatureGrid>
<NextSteps items={[{ to: '/guide', title: 'Guide', description: 'Start here' }]} />
```

`InstallTabs` takes an `ecosystem` (default `'js'`, today's npm/pnpm/yarn/bun tabs,
unchanged when the prop is unset):

| `ecosystem` | Tabs | `pkg` is |
|---|---|---|
| `js` | npm, pnpm, yarn, bun | the npm name |
| `gradle` | Kotlin DSL, Groovy, Version catalog (file tabs) | `group:artifact` |
| `go` | `go get`, `go.mod` (file tab) | the package path |
| `python` | uv, pip, poetry | the PyPI name |
| `rust` | `cargo add`, `Cargo.toml` (file tab) | the crate name |

File tabs show the file name above the body with a copy button, and no `$` prompt.
`version` fills the file tabs (default `x.y.z`, a visible placeholder). Go takes
`module` for the `go.mod` line when `pkg` is a sub-package; Gradle takes `alias`
for the version-catalog entry (default: the artifact name).

```tsx
<InstallTabs ecosystem="gradle" pkg="dev.torcato.android:common" version="0.1.0" alias="android-common" />
<InstallTabs ecosystem="go" pkg="github.com/rtorcato/go-common/env" module="github.com/rtorcato/go-common" version="0.1.0" />
<InstallTabs ecosystem="python" pkg="py-common" />
<InstallTabs ecosystem="rust" pkg="rc-env" version="0.1" />
```

`InstallTabs` also exports a named `CopyIcon({ done })` — reuse it rather than
adding a second copy icon.

## Navbar version chip, footer about, downloads

Root-export builders that return HTML strings for Docusaurus `type: 'html'` items:

| Export | Signature | Use |
|---|---|---|
| `versionChip` | `(version: string, href: string) => string` | navbar chip (`v1.20.0`) linking to the changelog; a leading `v` is stripped. Put it first in the right-hand navbar items |
| `footerAbout` | `({ name, description, logo? }) => string` | the first footer column's single `html` item: site mark, package name and one-line description |

```ts
navbar: { items: [{ type: 'html', position: 'right', value: versionChip('1.20.0', '/changelog') }] },
footer: { links: [
  { className: 'jt-footer-about', items: [{ html: footerAbout({ name: '@rtorcato/cf-common', description: 'Cloudflare helpers.' }) }] },
  { className: 'jt-footer-projects', title: 'Projects', items: PROJECT_FAMILY },
] },
```

`fetchMonthlyDownloads(pkg, timeoutMs = 5000)` from `@rtorcato/shared-docs/npm` returns the last month's npm downloads, or `null` on any failure (so the pill hides instead of failing the build). Call it at build time, e.g. in an async `docusaurus.config.ts` into `customFields`, and pass the result to `<Pills downloads>`. `formatDownloads(n)` from the same subpath formats it (`12345` → `12.3k`).

## Sidebar section headers

Set `className: 'jt-sidebar-section'` on a top-level sidebar category in `sidebars.ts` to
get a non-collapsible small-caps label with a hairline divider above it (none on the
first section) and flat child links. Works in both themes and the mobile drawer; nothing
changes until a site opts in. The sidebar scroll container also clips horizontal
overflow, so a wide custom row can't add a horizontal scrollbar.

```ts
{ type: 'category', label: 'Guides', className: 'jt-sidebar-section', collapsible: false, collapsed: false, items: ['intro'] }
```

## CLI and docs-site structure rules

`npx @rtorcato/shared-docs init` scaffolds a site; `doctor` reports drift from it (exit 1 on failures). Both follow these structure rules, and `doctor` warns when one drifts:

1. **CLI.** A repo that ships a command (a package `bin`, or skill scripts run as a command) has a docs page with `sidebar_label: CLI`, in Get started right after Install, listing every command and flag with a one-line description and an example. The homepage "Or use the CLI" block links to it. Use a top-level **CLI** section only when the commands need more than one page.
2. **Review.** A repo with a review page (`review*.md`) has a top-level **Review** sidebar section between Skills and Guides. The page shows a screenshot of the review UI and links the live demo if there is one; the skill pages that produce it link to it.
3. **Labels name the thing** ("CLI", "Review"), not a sentence.

`init` writes a `cli.md` stub and the homepage link when `package.json` has a `bin`. `doctor` warns when a `bin` exists but no doc is labelled CLI, when a `review*.md` page is not in a Review section, and when a review page has no image.

## Editing the list

Edit `src/family.ts` only — it's the one source of truth.

1. Add or change the `FamilyMember` entry. For an -ai skill repo set `group: 'ai'` and a
   `short` tagline, and add its `brand/favicon.svg` to `src/components/aiIcons.ts`. `href` prefers the published docs site,
   falling back to the GitHub repo with `dest: 'GitHub'`. **Verify the `href`
   resolves** — four entries have silently drifted to dead links before.
2. `pnpm build`, then commit `src/` and `dist/` **together**. `dist/` is committed
   on purpose for the remaining git-dep consumers; CI fails if it's stale.
3. Add a changeset (`pnpm changeset`). Changesets derives the version from it, so a
   change without one publishes **nothing** and never reaches any site.

Sites pick it up with `pnpm update @rtorcato/shared-docs`.
