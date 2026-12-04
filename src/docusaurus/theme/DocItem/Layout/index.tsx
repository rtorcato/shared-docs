import { useWindowSize } from '@docusaurus/theme-common'
import { useDoc } from '@docusaurus/plugin-content-docs/client'
// @theme-init, not @theme-original: from a theme plugin, @theme-original resolves to this file itself.
import Layout from '@theme-init/DocItem/Layout'
import type { ComponentProps } from 'react'
import HelpCard from '../../../HelpCard.js'

// Docusaurus drops the TOC column on a page with no headings, so the help card
// would vanish with it. On those pages (desktop only, TOC not hidden) this adds
// the column back holding just the card. Every other page renders unchanged.
export default function DocItemLayoutWithHelp(props: ComponentProps<typeof Layout>) {
	const { toc, frontMatter } = useDoc()
	const windowSize = useWindowSize()
	const emptyToc =
		!frontMatter.hide_table_of_contents &&
		toc.length === 0 &&
		(windowSize === 'desktop' || windowSize === 'ssr')
	if (!emptyToc) return <Layout {...props} />
	return (
		<div className="row jt-doc-notoc">
			<div className="col">
				<Layout {...props} />
			</div>
			<div className="col col--3">
				<div className="jt-toc-help-sticky">
					<HelpCard />
				</div>
			</div>
		</div>
	)
}
