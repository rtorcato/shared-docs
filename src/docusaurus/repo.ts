import { useThemeConfig } from '@docusaurus/theme-common'

type NavItem = { href?: string; items?: NavItem[] }
type SharedDocsThemeConfig = { sharedDocs?: { repoUrl?: string }; navbar?: { items?: NavItem[] } }

const REPO = /^https:\/\/github\.com\/[^/\s]+\/[^/\s#?]+/

/**
 * The site's GitHub repo URL: `themeConfig.sharedDocs.repoUrl` if set, else the
 * first navbar item linking to a github.com repo (not a profile). Null if neither.
 */
export function useRepoUrl(): string | null {
	const config = useThemeConfig() as SharedDocsThemeConfig
	const explicit = config.sharedDocs?.repoUrl
	if (explicit) return explicit.replace(/\/+$/, '')
	const walk = (items: NavItem[] = []): string | null => {
		for (const item of items) {
			const m = item.href?.match(REPO)
			if (m) return m[0].replace(/\.git$/, '')
			const nested = walk(item.items)
			if (nested) return nested
		}
		return null
	}
	return walk(config.navbar?.items)
}
