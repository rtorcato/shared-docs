import { useCodeBlockContext } from '@docusaurus/theme-common/internal'
import Buttons from '@theme/CodeBlock/Buttons'
import Container from '@theme/CodeBlock/Container'
import Content from '@theme/CodeBlock/Content'
import Title from '@theme/CodeBlock/Title'
// @theme-init, not @theme-original: from a theme plugin, @theme-original resolves to this file itself.
import Layout from '@theme-init/CodeBlock/Layout'
import type { ComponentProps } from 'react'

// lucide "file", stroke 2.
const FILE_ICON = (
	<svg
		className="jt-codebar__icon"
		xmlns="http://www.w3.org/2000/svg"
		width="14"
		height="14"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		focusable="false"
	>
		<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
		<path d="M14 2v4a2 2 0 0 0 2 2h4" />
	</svg>
)

// The code block bar: a block with a `title` gets filename, language tag and
// the Copy button in a 42px bar. Docusaurus 3.10 draws the title in
// CodeBlock/Layout (Content is just the <pre>), so this wraps Layout. Blocks
// without a title render the stock layout untouched.
export default function CodeBlockLayoutWithBar(props: ComponentProps<typeof Layout>) {
	const { metadata } = useCodeBlockContext()
	if (!metadata.title) return <Layout {...props} />
	const lang = metadata.language && metadata.language !== 'text' ? metadata.language : null
	return (
		<Container as="div" className={[props.className, metadata.className, 'jt-codeblock'].filter(Boolean).join(' ')}>
			<div className="jt-codebar">
				{FILE_ICON}
				<span className="jt-codebar__title">
					<Title>{metadata.title}</Title>
				</span>
				{lang ? <span className="jt-codebar__lang">{lang}</span> : null}
				<Buttons className="jt-codebar__buttons" />
			</div>
			<div className="jt-codeblock__content">
				<Content />
			</div>
		</Container>
	)
}
