/**
 * Monthly npm downloads for a package, for the `<Pills>` downloads pill. Call it
 * at build time (e.g. in an async `docusaurus.config.ts`, into `customFields`).
 * Resolves to `null` on any failure, so the pill hides instead of the build failing.
 */
export async function fetchMonthlyDownloads(pkg: string, timeoutMs = 5000): Promise<number | null> {
	try {
		const res = await fetch(`https://api.npmjs.org/downloads/point/last-month/${pkg}`, {
			signal: AbortSignal.timeout(timeoutMs),
		})
		if (!res.ok) return null
		const body = (await res.json()) as { downloads?: unknown }
		return typeof body.downloads === 'number' ? body.downloads : null
	} catch {
		return null
	}
}

/** 950 → "950", 12345 → "12.3k", 2_400_000 → "2.4M". */
export function formatDownloads(n: number): string {
	const short = (v: number, unit: string) => `${Number.parseFloat(v.toFixed(1))}${unit}`
	// 999_950 would round to "1000k", so it moves up a unit.
	if (n >= 999_950) return short(n / 1_000_000, 'M')
	if (n >= 1_000) return short(n / 1_000, 'k')
	return String(n)
}
