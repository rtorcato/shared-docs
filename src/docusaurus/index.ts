import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))

// The wrappers import these, but this package doesn't depend on them: they
// belong to the site's Docusaurus install. Under pnpm they don't resolve from
// this package's own directory (only via hidden hoisting, which a site can turn
// off), so alias each to the copy the site's theme-classic uses. Same file, so
// React contexts (code block, doc) stay one instance.
const SHARED = [
	'@docusaurus/theme-common',
	'@docusaurus/theme-common/internal',
	'@docusaurus/plugin-content-docs/client',
]
const CHAINS = [
	['@docusaurus/theme-classic'],
	['@docusaurus/preset-classic', '@docusaurus/theme-classic'],
	[],
]

function resolveFromSite(siteDir: string, spec: string): string | null {
	for (const chain of CHAINS) {
		try {
			let req = createRequire(path.join(siteDir, 'package.json'))
			for (const step of chain) req = createRequire(req.resolve(step))
			return req.resolve(spec)
		} catch {
			// try the next chain
		}
	}
	return null
}

/**
 * Docusaurus plugin: the `torcato.dev /` breadcrumb before the site logo and a
 * `← torcato.dev` first row in the mobile drawer, plus the docs-page layout's
 * code block bar, TOC help card and search ⌘K hint, via theme-component
 * wrappers (no swizzle in the site). Add it with `plugins: ['@rtorcato/shared-docs/docusaurus']`.
 */
export default function homeLinkPlugin(context?: { siteDir?: string }) {
	return {
		name: '@rtorcato/shared-docs/docusaurus',
		getThemePath: () => path.join(here, 'theme'),
		getClientModules: () => [path.join(here, 'home-link.css'), path.join(here, 'docs-page.css')],
		configureWebpack: () => {
			const alias: Record<string, string> = {}
			if (context?.siteDir) {
				for (const spec of SHARED) {
					const file = resolveFromSite(context.siteDir, spec)
					if (file) alias[`${spec}$`] = file
				}
			}
			return { resolve: { alias } }
		},
	}
}
