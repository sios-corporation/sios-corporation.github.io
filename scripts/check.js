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
			assert.equal(await page.evaluate(() => document.body.scrollWidth <= innerWidth + 1), true, path)
		}
	}
	assert.deepEqual(errors, [])
} finally {
	await browser.close()
}
