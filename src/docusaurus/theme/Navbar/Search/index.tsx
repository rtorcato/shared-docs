// @theme-init, not @theme-original: from a theme plugin, @theme-original resolves to this file itself.
import NavbarSearch from '@theme-init/Navbar/Search'
import { type ComponentProps, useEffect, useRef, useState } from 'react'

const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

// The ⌘K / Ctrl K hint inside the navbar search box. CSS shows it only when the
// box holds a search input (no search plugin means no box and no hint) and
// hides it where DocSearch already draws its own keys. The shortcut focuses
// that input unless the plugin already handled the key.
export default function NavbarSearchWithHint(props: ComponentProps<typeof NavbarSearch>) {
	const ref = useRef<HTMLSpanElement>(null)
	const [mac, setMac] = useState(true)
	useEffect(() => {
		setMac(isMac())
		const onKey = (e: KeyboardEvent) => {
			if (e.defaultPrevented || e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey)) return
			const input = ref.current?.parentElement?.querySelector('input')
			if (!input) return
			e.preventDefault()
			input.focus()
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [])
	return (
		<NavbarSearch {...props}>
			{props.children}
			<span ref={ref} className="jt-search-kbd" aria-hidden="true">
				{mac ? '⌘K' : 'Ctrl K'}
			</span>
		</NavbarSearch>
	)
}
