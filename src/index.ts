import { FAMILY, type FamilyMember, label } from './family.js'
import { COFFEE, HOME } from './home.js'

export { FAMILY, label } from './family.js'
export type { FamilyMember } from './family.js'
export { HOME } from './home.js'

/** A nav/footer link item — the neutral `{ label, href }` shape (works in Docusaurus, Fumadocs, or any framework). */
export type FamilyLink = { label: string; href: string }

/**
 * The family minus one member (by package name) — for a site's "Sibling
 * projects" grid, which should exclude the site's own package.
 *
 * @param selfName - the consuming package's name, e.g. "@rtorcato/cf-common"
 */
export const siblings = (selfName: string): FamilyMember[] =>
	FAMILY.filter((m) => m.name !== selfName)

/** The -ai skill repos (`group: 'ai'`), in `FAMILY` order — the `<AiSkills>` grid. */
export const aiSkills = (): FamilyMember[] => FAMILY.filter((m) => m.group === 'ai')

/**
 * Nav-dropdown / footer link items for the whole family (short label + href).
 * Spread into a navbar dropdown or footer column (Docusaurus, Fumadocs, or any framework).
 */
export const projectFamilyItems = (): FamilyLink[] =>
	FAMILY.map((m) => ({ label: label(m), href: m.href }))

/** The @rtorcato GitHub profile — nav "All on GitHub →" + footer links. */
export const GITHUB_PROFILE = 'https://github.com/rtorcato'

/**
 * Standard docs-site footer copyright line, stamped with the current year.
 *
 * @param builtWith - the framework named in the "Built with …" suffix.
 *   Defaults to `'Docusaurus'` so existing sites are unchanged; a Fumadocs
 *   site passes `copyright('Fumadocs')`.
 */
export const copyright = (builtWith = 'Docusaurus'): string =>
	`Copyright © ${new Date().getFullYear()} Richard Torcato. Built with ${builtWith}.`

/**
 * Docusaurus `footer.copyright` (rendered as HTML): a `← torcato.dev · Buy me a coffee`
 * line above the plain-text {@link copyright}. Styled by the `@rtorcato/shared-docs/docusaurus` plugin.
 *
 * @param builtWith - forwarded to {@link copyright}
 */
export const footerCopyright = (builtWith?: string): string =>
	`<div class="rt-home-footer"><a href="${HOME.href}">← ${HOME.label}</a><span class="rt-home-dot" aria-hidden="true">·</span><a href="${COFFEE.href}" target="_blank" rel="noopener noreferrer" aria-label="${COFFEE.label} (opens in new tab)"><svg class="rt-home-coffee" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><!-- lucide coffee, ISC --><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>${COFFEE.label}</a></div>${copyright(builtWith)}`

const esc = (v: string): string =>
	v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Navbar version chip: a Docusaurus `type: 'html'` navbar item linking to the
 * changelog. Put it first in the right-hand items, before GitHub and npm.
 *
 * @example { type: 'html', position: 'right', value: versionChip('1.20.0', '/changelog') }
 */
export const versionChip = (version: string, href: string): string =>
	`<a class="jt-version-chip" href="${esc(href)}" aria-label="Version ${esc(version.replace(/^v/, ''))}, changelog">v${esc(version.replace(/^v/, ''))}</a>`

/**
 * Footer about block: the first footer column's single `html` item, holding the
 * site mark, package name and one-line description. Give that column
 * `className: 'jt-footer-about'` (and the Projects column `jt-footer-projects`).
 */
export const footerAbout = (opts: { name: string; description: string; logo?: string }): string =>
	`<div class="jt-footer-about__head">${opts.logo ? `<img class="jt-footer-about__mark" src="${esc(opts.logo)}" alt="" width="24" height="24">` : ''}<span class="jt-footer-about__name">${esc(opts.name)}</span></div><p class="jt-footer-about__desc">${esc(opts.description)}</p>`
