---
name: shared-docs
description: Use when wiring a docs site's navbar dropdown, footer, copyright line, or "Sibling projects" grid in a project that depends on @rtorcato/shared-docs, or when adding/editing a member of the @rtorcato sibling list. Covers the FAMILY data, the nav/footer builders, the Docusaurus components and their subpath imports, and the two intentional footguns in siblings() and label().
---

# Using @rtorcato/shared-docs

`@rtorcato/shared-docs` is the single source of truth for the `@rtorcato` open-source
projects — the list itself, plus framework-neutral nav/footer builders and five
Docusaurus React components. ESM-only, Node ≥22, React 18/19 as a peer dep.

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
   `Siblings`, `AiSkills` and `UseWithAI` import `@docusaurus/Link` (`UseWithAI` also `@theme/CodeBlock`).
   In Fumadocs or any non-Docusaurus site use the data helpers and render your own
   markup. `InstallTabs` and `CommandBlock` are plain React and work anywhere.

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
| `FamilyMember` | `{ name, tagline, href, dest: 'Docs' \| 'GitHub', accent, group?, short? }` | type only; `group: 'ai'` and `short` (a one-line tagline) are set on the -ai skill repos |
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
| `/components/InstallTabs` | `{ pkg: string }` | npm/pnpm/yarn/bun tabs with a copy button |
| `/components/CommandBlock` | `{ commands: string[] }` | a stack of copyable command rows |
| `/components/AiSkills` | `{ self: string }` (package or short name) | the "Part of the -ai skills" row: one card per `group: 'ai'` entry, the site's own card highlighted |
| `/components/UseWithAI` | `{ repo, plugin, pkg?, agentsPath?, skill?, name?, blurb? }` | the "Use with AI" section — skills CLI, Claude Code plugin install, and AGENTS.md (from `pkg` in node_modules, or from the repo when `pkg` is omitted) |

```tsx
// src/pages/index.tsx
import InstallTabs from '@rtorcato/shared-docs/components/InstallTabs'
import Siblings from '@rtorcato/shared-docs/components/Siblings'

<InstallTabs pkg="@rtorcato/cf-common" />
<Siblings self="@rtorcato/cf-common" />
```

`InstallTabs` also exports a named `CopyIcon({ done })` — reuse it rather than
adding a second copy icon.

## Sidebar section headers

Set `className: 'jt-sidebar-section'` on a top-level sidebar category in `sidebars.ts` to
get a non-collapsible small-caps label with a hairline divider above it (none on the
first section) and flat child links. Works in both themes and the mobile drawer; nothing
changes until a site opts in. The sidebar scroll container also clips horizontal
overflow, so a wide custom row can't add a horizontal scrollbar.

```ts
{ type: 'category', label: 'Guides', className: 'jt-sidebar-section', collapsible: false, collapsed: false, items: ['intro'] }
```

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
