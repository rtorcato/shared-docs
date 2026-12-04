import type { ReactElement } from 'react'
import { useRepoUrl } from './repo.js'

/** The TOC help card: "Found a bug or missing helper?" + a new-issue link. Renders nothing without a repo URL. */
export default function HelpCard(): ReactElement | null {
	const repo = useRepoUrl()
	if (!repo) return null
	return (
		<div className="jt-toc-help">
			<p className="jt-toc-help__title">Found a bug or missing helper?</p>
			<a
				className="jt-toc-help__link"
				href={`${repo}/issues/new`}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Open an issue (opens in new tab)"
			>
				Open an issue <span aria-hidden="true">↗</span>
			</a>
		</div>
	)
}
