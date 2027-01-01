<!-- brand-kit:banner:start -->
<picture>
  <source media="(max-width: 640px)" srcset="./brand/banner-mobile.png">
  <img src="./brand/banner.png" alt="One sibling list for every docs site." width="1600">
</picture>
<!-- brand-kit:banner:end -->

# @rtorcato/shared-docs

Shared data and helpers for the `@rtorcato` docs sites — the framework-neutral
sibling list and nav/footer builders, plus Docusaurus components.

[<img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy me a coffee" height="40">](https://buymeacoffee.com/rtorcato)

The single source of truth for the **sibling list** — the cross-links
every `@rtorcato/*` docs site shows in its nav, footer, and landing grid. Edit
the list once here; each site picks it up on its next build.

## Install

```sh
pnpm add -D @rtorcato/shared-docs
```

Published to npm as a normal semver package. There's no install-time build step
(no `allowBuilds` allowlisting needed in consumers). Update with
`pnpm update @rtorcato/shared-docs`.

> **Migrating from the git dependency?** Earlier versions of this README
> recommended `github:rtorcato/shared-docs`, which resolves to whatever is
> currently on `main` — unpinned, and updated with no release step in between.
> Replace it with the npm dep above. That path no longer works: `dist/` is not
> committed, and the git dep has no build step.

## Usage

**Docusaurus config** (`docusaurus.config.ts`) — nav dropdown + footer:

```ts
import { projectFamilyItems } from '@rtorcato/shared-docs'

const PROJECT_FAMILY = projectFamilyItems() // { label, href }[]

// navbar dropdown:
{ type: 'dropdown', label: 'Projects', items: [{ label: 'All on GitHub →', href: GITHUB_PROFILE }, ...PROJECT_FAMILY] }
// footer column:
{ title: 'Projects', items: PROJECT_FAMILY }
```

**Landing page** (`src/pages/index.tsx`) — "Sibling projects" grid, excluding
your own package:

```tsx
import { siblings, type FamilyMember } from '@rtorcato/shared-docs'

const SIBLINGS = siblings('@rtorcato/cf-common')
```

## Back to torcato.dev

Every sibling site links back to [torcato.dev](https://torcato.dev). Docusaurus has
no config slot before the logo, so a small theme plugin does it; a site adds one
line and swizzles nothing.

`shared-docs init` scaffolds both the plugin and `footerCopyright()` for new sites. `doctor`
warns on an older site that lacks the plugin; add the lines below by hand, since `init` never
rewrites an existing `docusaurus.config.ts`.

```ts
// docusaurus.config.ts
import { footerCopyright } from '@rtorcato/shared-docs'

plugins: ['@rtorcato/shared-docs/docusaurus'],
themeConfig: { footer: { copyright: footerCopyright() } },
```

- **Navbar:** a `torcato.dev /` breadcrumb before the site logo, on every page.
- **Mobile drawer:** `← torcato.dev` as the first row, above Docs. It wraps the
  drawer layout, so a site that swizzles `Navbar/MobileSidebar/PrimaryMenu` with its
  own list still gets it. Don't add the row to that list by hand.
- **Footer:** `footerCopyright()` puts a `← torcato.dev · Buy me a coffee` line above the copyright.
  It returns HTML (Docusaurus renders `footer.copyright` as HTML); `copyright()` stays
  plain text for non-Docusaurus callers.

Colour comes from `--jt-muted-strong`, added to `theme-tokens.css`. A site whose
copy predates it falls back to the same values; run `shared-docs init --update` to
refresh it. A site's own `src/theme/Navbar/Logo` or `Navbar/MobileSidebar/Layout`
overrides the plugin's.

## API

- `FAMILY: FamilyMember[]` — the full list (all packages, including each site's own).
- `siblings(selfName): FamilyMember[]` — the list minus one package, for a grid.
- `projectFamilyItems(): { label, href }[]` — nav/footer link items for the whole list.
- `label(member): string` — short label (package name without the `@rtorcato/` scope).
- `copyright(builtWith?): string` — footer copyright line, stamped with the current
  year. Defaults to `'Docusaurus'`; a Fumadocs site passes `copyright('Fumadocs')`.
- `GITHUB_PROFILE: string` — the `@rtorcato` GitHub profile URL.
- `aiSkills(): FamilyMember[]` — the `group: 'ai'` entries, in `FAMILY` order.
- `FamilyMember` — `{ name, tagline, href, dest, accent, group?, short?, status?, lightAccent? }`.
  `status: 'pre-v1'` marks a repo with no docs site or release yet; cards show it beside `dest`.
  `lightAccent` overrides the light-mode card title when the accent's 55% mix with black misses AA on white, and `init` writes it as the light-mode accent.

Two behaviours worth knowing, both intentional:

- `siblings()` returns the **full list unchanged** if `selfName` isn't in `FAMILY`,
  so a typo makes a site render itself in its own grid. Pass the exact package name.
- `label()` only strips `@rtorcato/`. A member outside that scope renders as-is.

## Use with AI

This repo ships a self-contained agent skill so coding agents wire the nav, footer,
and sibling grid correctly — including the two footguns above.

**Any agent with the [`skills`](https://www.npmjs.com/package/skills) CLI** — one
command, straight from GitHub (no clone, no package install):

```sh
npx skills add https://github.com/rtorcato/shared-docs --skill shared-docs
```

Source: [`skills/shared-docs/SKILL.md`](./skills/shared-docs/SKILL.md).

### `<UseWithAI>` on your own landing page

The package also ships the "Use with AI" section that the torcato.dev docs sites show on
their landing pages. It renders three cards: the skills CLI, the Claude Code
plugin marketplace, and an `AGENTS.md` card for Cursor, Copilot and Codex.

```tsx
import UseWithAI from '@rtorcato/shared-docs/components/UseWithAI'

// A published package that ships AGENTS.md in its tarball:
<UseWithAI repo="rtorcato/cf-common" plugin="cf-common" pkg="@rtorcato/cf-common" />

// No single package ships AGENTS.md (a monorepo, say). Leave out pkg:
<UseWithAI repo="rtorcato/my-monorepo" plugin="my-monorepo" agentsPath="docs/AGENTS.md" />
```

- `repo` (required): GitHub `owner/name`. It's used for the skills CLI command,
  the marketplace, and the "Read the rules →" link.
- `plugin` (required): the Claude Code plugin id, which is also the marketplace id.
- `pkg` (optional): the npm package name. With it, the `AGENTS.md` card points at
  `node_modules/<pkg>/AGENTS.md`. Without it, the card links to the repo's copy.
- `agentsPath` (optional): where the rules file lives in `repo`. Defaults to `AGENTS.md`.
- `skill` / `name` (optional): the skill directory under `skills/` and the display
  name in the intro line. Both default to `plugin`.
- `blurb` (optional): replaces the intro line.

### `<AiSkills>` on an -ai skill repo's site

`<AiSkills self="print3d-ai" />` renders the "Part of the -ai skills" row: one card
per `group: 'ai'` entry in `FAMILY`, with the site's own card highlighted. To add a
repo, give its `FAMILY` entry `group: 'ai'` and a `short` tagline, and its
`brand/favicon.svg` to `src/components/aiIcons.ts`.

## Docs-page layout

The shared pieces of the docs-page layout (DESIGN.md, "Docs page"). Colour comes
only from the `--jt-*` tokens, so each site renders in its own accent.

### Components

```tsx
import Pills from '@rtorcato/shared-docs/components/Pills'
import FeatureGrid, { FeatureCard } from '@rtorcato/shared-docs/components/FeatureGrid'
import NextSteps from '@rtorcato/shared-docs/components/NextSteps'

<Pills version="1.20.0" downloads={downloads} license="MIT" node=">=22" format="ESM" deps={0} />

<FeatureGrid>
  <FeatureCard icon="zap" title="Tree-shakeable">Import only what you use.</FeatureCard>
  <FeatureCard icon="shield" title="Typed errors">Every failure is a typed error.</FeatureCard>
</FeatureGrid>

<NextSteps items={[{ to: '/docs/usage', title: 'Usage guide', description: 'Common patterns', icon: 'book' }]} />
```

- `Pills`: the meta-pill row under a page's lead, which replaces the badge row.
  `version` is required. Leave out a prop, or pass `null` for `downloads`, and its
  pill is hidden.
- `FeatureGrid` / `FeatureCard`: two columns, or one under 720px.
- `NextSteps`: link cards that close a page.
- `icon` takes a built-in lucide glyph name (`zap`, `shield`, `code`, `package`,
  `terminal`, `book`, `layers`, `file`, `database`, `plug`, `globe`, `lock`,
  `check`, `search`) or your own node, such as a `lucide-react` icon.

Fetch the downloads figure at build time, in an async `docusaurus.config.ts`.
`fetchMonthlyDownloads` resolves to `null` on any failure, so the pill hides and
the build doesn't fail:

```ts
import { fetchMonthlyDownloads } from '@rtorcato/shared-docs/npm'

export default async function createConfig() {
  const downloads = await fetchMonthlyDownloads('@rtorcato/cf-common')
  return { /* … */ customFields: { downloads } }
}
```

### Theme plugin

With `plugins: ['@rtorcato/shared-docs/docusaurus']` a site also gets these, and
swizzles nothing:

- **Code block bar.** A block with a `title` gets a bar holding the file icon and
  filename, a language tag, and the Copy button. Blocks without a title look the
  same as before.
- **TOC help card.** "Found a bug or missing helper?" and an `Open an issue ↗`
  link sit under "On this page". The card also shows on pages with no headings.
  The repo comes from `themeConfig.sharedDocs.repoUrl`, or else from the first
  navbar item that links to a github.com repo. If neither exists, there is no card.
- **Search hint.** A `⌘K` hint (`Ctrl K` off macOS) shows in the navbar search
  box, and the shortcut focuses the box. A site with no search plugin shows
  neither. DocSearch keeps its own hint.

The version chip and the footer about block are config helpers from the root
entry:

```ts
import { footerAbout, versionChip } from '@rtorcato/shared-docs'

// navbar.items, first on the right:
{ type: 'html', position: 'right', value: versionChip('1.20.0', '/docs/changelog') }

// footer.links: the about column first, then Projects in two columns:
{ className: 'jt-footer-about', items: [{ html: footerAbout({ name: 'cf-common', description: '…', logo: '/img/logo.svg' }) }] },
{ title: 'Projects', className: 'jt-footer-projects', items: projectFamilyItems() },
```

### CSS (`assets/theme.css`)

`shared-docs init --update` carries these rules:

- `:::info` and `:::note` use the accent. Every admonition gets the same shape.
- Line numbers are dimmed, and highlighted lines get the soft accent with a left
  bar.
- `jt-sidebar-section` labels and the active link's accent text and fill (no bar).
- The footer's `jt-footer-about` and `jt-footer-projects` columns.

**Contrast.** Accent text on `--jt-accent-soft` misses 4.5:1 for every site's
light accent (2.1 to 4.4:1). In light mode that text (the active sidebar link,
the version pill and admonition links) uses `--jt-heading`, and the bar and
border keep the accent. Every dark accent passes (5.4 to 9.1:1).

## Adding / editing a sibling

Edit `src/family.ts` and commit. `dist/` is build output and isn't tracked —
`prepack` builds it at publish time.

Don't bump `version` or tag by hand. Add a changeset (`pnpm changeset`) to any change
consumers need; a `chore:` or `docs:` change without one publishes nothing, so it never
reaches consumers. Sites then pick it up via `pnpm update @rtorcato/shared-docs`.

**Merging to `main` does not release.** Each push opens or updates a "Version
Packages" PR; merging it publishes the release, after one approval in the `release`
environment.

## Colour and theming

This repo's components consume `--ifm-*`/`--jt-*` colour tokens; `repo-tooling`'s
`tooling/docusaurus/` owns the theme that defines them. See "Boundary with
repo-tooling" in `CLAUDE.md` before adding CSS.

### Sidebar section headers

`theme.css` ships an opt-in section style. Set the `jt-sidebar-section` class on a
top-level category in `sidebars.ts`; it becomes a non-collapsible small-caps label
with a hairline divider above it (none on the first section) and flat child links.
It works in both themes and in the mobile drawer. Nothing changes until a site adds
the class.

```ts
const sidebars: SidebarsConfig = {
  docs: [
    { type: 'category', label: 'Guides', className: 'jt-sidebar-section', collapsible: false, collapsed: false, items: ['intro'] },
    { type: 'category', label: 'Reference', className: 'jt-sidebar-section', collapsible: false, collapsed: false, items: ['api'] },
  ],
}
```

The sidebar scroll container also clips horizontal overflow, so a wide custom row
cannot add a horizontal scrollbar.

### Docs-site structure rules

Every site follows these, and `doctor` warns when one drifts (#231):

1. **CLI.** A repo that ships a command (a package `bin`, or skill scripts run as a
   command) has a docs page labelled **CLI** (`sidebar_label: CLI`). It sits in Get
   started right after Install and lists every command and flag, each with a one-line
   description and an example. The homepage "Or use the CLI" block links to it. Use a
   top-level **CLI** section only when the commands need more than one page, for
   example one page per command.
2. **Review.** A repo with a review page has a top-level **Review** sidebar section
   between Skills and Guides. The page shows a screenshot of the review UI and links
   the live demo if there is one; the skill pages that produce it link to it.
3. **Labels name the thing** ("CLI", "Review"), not a sentence ("The design-ai command").

`init` writes a `cli.md` stub and the homepage link when `package.json` has a `bin`.
`doctor` warns when a `bin` exists but no doc is labelled CLI, when a `review*.md`
page is not in a Review section, and when a review page has no image.

## CLI

`shared-docs` scaffolds a Docusaurus docs site wired to this package. It has no
runtime dependencies (node built-ins only) and never prompts.

```sh
npx @rtorcato/shared-docs init      # apps/docs: theme, tokens, Projects dropdown, footer,
                                    # landing page with <Siblings>, mobile drawer, TS 7-ready tsconfig
npx @rtorcato/shared-docs doctor    # report drift from the scaffold (exit 1 on failures)
```

The site URL and deploy target come from `.repo-tooling.json`
`record.config.docs.{url, deploy}` when present (the CLI only reads it), else
the `--url` / `--deploy` flags (which also override the file), else
`https://<owner>.github.io/<repo>/` deployed to GitHub Pages. `deploy` is
`github`, `cloudflare` (repo-tooling's Cloudflare reusable workflow; needs the
`CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` secrets) or `none` (no
workflow). `doctor` checks the Docusaurus `url`/`baseUrl` and the workflow
against those settings.

Brand assets (banner, social card, favicon) live in
[`@rtorcato/brand-kit`](https://github.com/rtorcato/brand-kit): run
`npx @rtorcato/brand-kit` to write `brand/`, then `shared-docs init` copies the
favicon and social card into `apps/docs/static/img`. `shared-docs brand` is a
deprecated alias that only points there.

Options: `--dir`, `--tagline`, `--accent` / `--accent-dark` (hex), `--typedoc`,
`--helpers`, `--update`, `--json`, `--yes` (accepted for parity; nothing prompts).
Tagline and accent default to the package's `FAMILY` entry, then `package.json`.
Files are only written when missing, so re-running never overwrites hand edits.
`init --update` is the exception: it replaces the shipped verbatim assets
(`theme.css`, `_jt-tokens.css`, `_jt-fonts.css`, `fonts/*.woff2`, `scripts/*.mjs`) that `doctor` flags as drifted,
and still never touches the generated config, pages or other editable files.
In a Changesets repo it also keeps your own `scripts/sync-changelog.mjs` instead of replacing it with the semantic-release variant.
