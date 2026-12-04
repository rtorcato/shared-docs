// Ambient shims so the component sources typecheck standalone without pulling
// the full Docusaurus/Infima type packages. The real modules resolve in the
// consuming Docusaurus site at its own build time.

declare module '*.module.css' {
	const classes: { readonly [key: string]: string }
	export default classes
}

declare module '@docusaurus/Link' {
	import type { ComponentProps, ReactElement } from 'react'
	export default function Link(props: ComponentProps<'a'> & { to?: string }): ReactElement
}

declare module '@theme/CodeBlock' {
	import type { ReactElement, ReactNode } from 'react'
	export default function CodeBlock(props: {
		language?: string
		className?: string
		children?: ReactNode
	}): ReactElement
}

declare module '@theme-init/Navbar/Logo' {
	import type { ReactElement } from 'react'
	export default function Logo(props: Record<string, unknown>): ReactElement
}

declare module '@theme-init/Navbar/MobileSidebar/Layout' {
	import type { ReactElement, ReactNode } from 'react'
	export default function Layout(props: {
		header?: ReactNode
		primaryMenu?: ReactNode
		secondaryMenu?: ReactNode
	}): ReactElement
}

declare module '@docusaurus/theme-common' {
	export function useThemeConfig(): Record<string, unknown>
	export function useWindowSize(): 'desktop' | 'mobile' | 'ssr'
}

declare module '@docusaurus/theme-common/internal' {
	export function useCodeBlockContext(): {
		metadata: { title?: string; language?: string; className?: string }
	}
}

declare module '@docusaurus/plugin-content-docs/client' {
	export function useDoc(): {
		toc: readonly unknown[]
		frontMatter: { hide_table_of_contents?: boolean }
	}
}

declare module '@theme/CodeBlock/Container' {
	import type { ReactElement, ReactNode } from 'react'
	export default function Container(props: {
		as: 'div' | 'pre'
		className?: string
		children?: ReactNode
	}): ReactElement
}

declare module '@theme/CodeBlock/Title' {
	import type { ReactNode } from 'react'
	export default function Title(props: { children?: ReactNode }): ReactNode
}

declare module '@theme/CodeBlock/Content' {
	import type { ReactElement } from 'react'
	export default function Content(props: { className?: string }): ReactElement
}

declare module '@theme/CodeBlock/Buttons' {
	import type { ReactElement } from 'react'
	export default function Buttons(props: { className?: string }): ReactElement
}

declare module '@theme-init/CodeBlock/Layout' {
	import type { ReactElement } from 'react'
	export default function Layout(props: { className?: string }): ReactElement
}

declare module '@theme-init/TOC' {
	import type { ReactElement } from 'react'
	export default function TOC(props: Record<string, unknown>): ReactElement
}

declare module '@theme-init/DocItem/Layout' {
	import type { ReactElement, ReactNode } from 'react'
	export default function Layout(props: { children?: ReactNode }): ReactElement
}

declare module '@theme-init/Navbar/Search' {
	import type { ReactElement, ReactNode } from 'react'
	export default function NavbarSearch(props: {
		children?: ReactNode
		className?: string
	}): ReactElement
}
