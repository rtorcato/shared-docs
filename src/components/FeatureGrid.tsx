import type { ReactElement, ReactNode } from 'react'
import styles from './FeatureGrid.module.css'
import { type IconName, renderIcon } from './icons.js'

export type FeatureCardProps = {
	/** A built-in lucide glyph name, or your own node (e.g. a lucide-react icon). */
	icon: IconName | ReactNode
	title: ReactNode
	children: ReactNode
}

/** One feature: tinted icon tile, title, muted body. Use inside `<FeatureGrid>`. */
export function FeatureCard({ icon, title, children }: FeatureCardProps): ReactElement {
	return (
		<div className={styles.card}>
			<span className={styles.tile} aria-hidden="true">
				{renderIcon(icon)}
			</span>
			<h3 className={styles.title}>{title}</h3>
			<div className={styles.body}>{children}</div>
		</div>
	)
}

/** Two-column grid of `<FeatureCard>`s (one column under 720px). Replaces an intro's feature bullets. */
export default function FeatureGrid({ children }: { children: ReactNode }): ReactElement {
	return <div className={styles.grid}>{children}</div>
}
