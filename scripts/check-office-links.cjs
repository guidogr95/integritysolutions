const assert = require('node:assert/strict')
const { test } = require('node:test')
const { chromium } = require('playwright')

const origin = process.env.SEO_TEST_ORIGIN ?? 'http://127.0.0.1:3000'
const offices = [
  { city: 'Quito', hash: '#oficina-quito' },
  { city: 'Guayaquil', hash: '#oficina-guayaquil' },
]
const viewports = [
  { name: 'desktop', width: 1440, height: 900, isMobile: false },
  { name: 'mobile', width: 390, height: 844, isMobile: true },
]

test('office links and JSON-LD resolve to server-rendered contact details', async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  t.after(() => browser.close())
  const page = await browser.newPage({ javaScriptEnabled: false })

  const service = await page.goto(origin + '/servicios/poligrafo')
  assert.equal(service?.status(), 200)
  const graphs = await page.locator('script[type="application/ld+json"]').allTextContents()
  const organizationGraph = graphs.map((value) => JSON.parse(value)).find((value) => Array.isArray(value['@graph']))?.['@graph']
  assert.ok(organizationGraph, 'expected an organization graph')

  for (const { city, hash } of offices) {
    const target = '/contacto' + hash
    assert.equal(await page.locator('footer').getByRole('link', { name: city, exact: true }).getAttribute('href', { timeout: 1500 }), target)
    const entity = organizationGraph.find((node) => node['@type'] === 'LocalBusiness' && node.address?.addressLocality === city)
    assert.ok(entity)
    assert.equal(entity.url, 'https://www.integritysolutions.ec' + target)
  }

  const contact = await page.goto(origin + '/contacto')
  assert.equal(contact?.status(), 200)
  for (const { city, hash } of offices) {
    const details = page.locator('main ' + hash)
    assert.equal(await details.count(), 1)
    assert.equal(await details.getByText(city, { exact: true }).count(), 1)
    assert.ok(await details.locator('a[href^="tel:"]').count())
  }
})

for (const { name, width, height, isMobile } of viewports) {
  test(`${name}: footer links open both office details`, async (t) => {
    const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
    t.after(() => browser.close())
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile,
      hasTouch: isMobile,
      reducedMotion: 'reduce',
    })

    for (const { city, hash } of offices) {
      await page.goto(origin + '/', { waitUntil: 'domcontentloaded' })
      await page.locator('footer').getByRole('link', { name: city, exact: true }).click({ timeout: 5000 })
      await page.waitForURL(origin + '/contacto' + hash, { timeout: 5000 })
      try {
        await page.waitForFunction((selector) => {
          const target = document.querySelector(selector)
          const header = document.querySelector('header')
          if (!target || !header) return false
          const { top, bottom } = target.getBoundingClientRect()
          return top >= header.getBoundingClientRect().bottom - 1 && bottom <= window.innerHeight
        }, hash, { timeout: 7000 })
      } catch (error) {
        const bounds = await page.locator(hash).boundingBox({ timeout: 1000 })
        throw new Error(`${city} did not scroll into view: ${JSON.stringify(bounds)}`, { cause: error })
      }
    }
  })
}
