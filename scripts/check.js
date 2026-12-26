import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const pages = JSON.parse(readFileSync('_site/search.json', 'utf8'))
const browser = await chromium.launch()
try {
	const page = await browser.newPage({ reducedMotion: 'reduce' })
	const errors = []
	page.setDefaultTimeout(6000)
	page.on('pageerror', error => errors.push(error.message))
	page.on('response', res => {
		if (res.status() >= 400 && res.url().startsWith('http://127.0.0.1:8123/')) errors.push(res.url())
	})
	for (const width of [375, 1360]) {
		await page.setViewportSize({ width, height: 850 })
		for (const [, path] of pages) {
			if (path.includes('#')) continue
			await page.goto('http://127.0.0.1:8123' + path, { waitUntil: 'domcontentloaded' })
			await page.locator('main h1').first().waitFor()
			if (path === '/') {
				await page.click('#find')
				await page.fill('#search input', 'linux')
				await page.waitForSelector('#results a')
				await page.keyboard.press('Escape')
				if (width === 375) {
					await page.click('#menu')
					await page.waitForSelector('#navigation.open')
				}
			}
			if (path === '/projects.html') {
				await page.waitForFunction(() => typeof document.querySelector("#filter").oninput === "function")
				await page.fill('#filter', 'no_match_735')
				await page.waitForSelector('#empty')
			}
			if (path === '/sios-bootloader/') {
				await page.waitForFunction(() => typeof document.querySelector('[data-shot="boot-test"]').onclick === 'function')
				await page.click('[data-shot="boot-test"]')
				await page.click('[data-preview]')
				await page.waitForSelector('#viewer[open]')
				await page.keyboard.press('Escape')
			}
			if (path.endsWith('/docs/')) await page.waitForSelector('#toc a', { state: 'attached' })
			if (path.endsWith('/releases.html')) {
				await page.waitForFunction(() => typeof document.querySelector('#release-filter').oninput === 'function')
				await page.fill('#release-filter', 'no_match_735')
				await page.waitForSelector('#none')
			}
			const layout = await page.evaluate(async () => {
				await document.fonts.ready
				await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
				const viewport = window.innerWidth
				const actual = Math.max(document.body.scrollWidth, document.documentElement.scrollWidth)
				if (actual <= viewport + 1) return { viewport, actual }
				const offenders = []
				for (const el of document.body.querySelectorAll('*')) {
					const rect = el.getBoundingClientRect()
					if (!rect.width || rect.right <= viewport + 1) continue
					if (el.parentElement?.closest('pre, .table-container')) continue
					offenders.push({
						element: el.tagName + (el.id ? '#' + el.id : ''),
						classes: el.className,
						right: Math.round(rect.right),
						width: Math.round(rect.width),
						text: el.textContent.trim().slice(0, 48)
					})
					if (offenders.length === 12) break
				}
				return { viewport, actual, offenders }
			})
			assert.ok(layout.actual <= layout.viewport + 1, path + ' ' + JSON.stringify(layout))
		}
	}
	assert.deepEqual(errors, [])
} finally {
	await browser.close()
}
