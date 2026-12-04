import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { fetchMonthlyDownloads, formatDownloads } from '../dist/npm.js'
import { footerAbout, versionChip } from '../dist/index.js'

const realFetch = globalThis.fetch
afterEach(() => {
	globalThis.fetch = realFetch
})

test('formatDownloads shortens to k / M without a "1000k"', () => {
	assert.equal(formatDownloads(950), '950')
	assert.equal(formatDownloads(12_345), '12.3k')
	assert.equal(formatDownloads(2_000), '2k')
	assert.equal(formatDownloads(999_960), '1M')
	assert.equal(formatDownloads(2_400_000), '2.4M')
})

test('fetchMonthlyDownloads returns the count', async () => {
	globalThis.fetch = async () => new Response(JSON.stringify({ downloads: 4321 }))
	assert.equal(await fetchMonthlyDownloads('@rtorcato/x'), 4321)
})

test('fetchMonthlyDownloads resolves null on HTTP error, bad body or network failure', async () => {
	globalThis.fetch = async () => new Response('nope', { status: 429 })
	assert.equal(await fetchMonthlyDownloads('x'), null)
	globalThis.fetch = async () => new Response(JSON.stringify({ error: 'not found' }))
	assert.equal(await fetchMonthlyDownloads('x'), null)
	globalThis.fetch = async () => {
		throw new Error('offline')
	}
	assert.equal(await fetchMonthlyDownloads('x'), null)
})

test('versionChip and footerAbout escape their inputs', () => {
	assert.match(versionChip('v1.2.0', '/changelog'), />v1\.2\.0</)
	assert.ok(!footerAbout({ name: '<x>', description: '"a"' }).includes('<x>'))
	assert.ok(footerAbout({ name: 'n', description: 'd', logo: '/img/logo.svg' }).includes('alt=""'))
})
