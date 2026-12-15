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

test('polygraph shows the Ecuador heading, verified offices and a visible quote route', async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  t.after(() => browser.close())
  const page = await browser.newPage({ javaScriptEnabled: false })

  const response = await page.goto(origin + '/servicios/poligrafo')
  assert.equal(response?.status(), 200)
  const main = page.locator('main')
  const heading = main.getByRole('heading', { level: 1 })
  assert.equal(await heading.count(), 1)
  assert.equal(await heading.textContent(), 'Pruebas poligráficas en Ecuador')

  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents()
  const graph = schemas.map((schema) => JSON.parse(schema)).find((schema) => Array.isArray(schema['@graph']))?.['@graph']
  assert.ok(graph, 'expected the corporate graph')

  for (const { city, hash } of offices) {
    const cityHeading = page.getByRole('heading', { level: 2, name: `Pruebas poligráficas en ${city}`, exact: true })
    const office = main.getByRole('article').filter({ has: cityHeading })
    assert.equal(await office.count(), 1)
    const business = graph.find((node) => node['@type'] === 'LocalBusiness' && node.address?.addressLocality === city)
    assert.ok(business, `expected a verified office for ${city}`)
    const address = await office.locator('address').innerText({ timeout: 1500 })
    assert.equal(address.replace(/\s*\n\s*/g, ', '), business.address.streetAddress)
    const link = office.getByRole('link', { name: `Ver oficina de ${city}`, exact: true })
    assert.equal(await link.getAttribute('href', { timeout: 1500 }), '/contacto' + hash)
  }

  const quote = main.getByRole('link', { name: 'Solicitar cotización de preempleo', exact: true })
  assert.equal(await quote.getAttribute('href', { timeout: 1500 }), '/contacto')
  await quote.click({ timeout: 5000 })
  assert.equal(page.url(), origin + '/contacto')
  assert.equal(await page.getByRole('heading', { level: 2, name: 'Envíanos un mensaje' }).count(), 1)

  await page.goto(origin + '/servicios/integrity-report')
  assert.equal(await page.getByRole('heading', { level: 1, name: 'Integrity Report', exact: true }).count(), 1)
  assert.equal(await page.getByRole('heading', { level: 2, name: /^Pruebas poligráficas en/ }).count(), 0)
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
