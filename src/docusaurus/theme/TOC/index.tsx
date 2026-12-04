// @theme-init, not @theme-original: from a theme plugin, @theme-original resolves to this file itself.
import TOC from '@theme-init/TOC'
import type { ComponentProps } from 'react'
import HelpCard from '../../HelpCard.js'

// The help card under "On this page". Pages with no headings get it from the
// DocItem/Layout wrapper instead, since Docusaurus doesn't render a TOC there.
export default function TOCWithHelp(props: ComponentProps<typeof TOC>) {
	return (
		<>
			<TOC {...props} />
			<HelpCard />
		</>
	)
}
