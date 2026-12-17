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
    const [label, cid] = city === 'Quito'
      ? ['Ver oficina en Google Maps', '12405428835918081706']
      : ['Ver edificio en Google Maps', '14917736331381568047']
    assert.equal(await details.getByRole('link', { name: label }).getAttribute('href', { timeout: 1500 }),
      'https://www.google.com/maps?cid=' + cid)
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

  const faq = main.getByRole('region', { name: 'Preguntas frecuentes' })
  assert.equal(await faq.count(), 1)
  await faq.locator('summary').filter({ hasText: /¿Cuánto dura/ }).click({ timeout: 3000 })
  assert.equal(await faq.getByText(/90 y 120 minutos/).isVisible(), true)
  assert.match(await faq.textContent(), /informe confidencial/)
  const quote = main.getByRole('link', { name: 'Cotizar prueba de polígrafo', exact: true })
  assert.equal(await quote.getAttribute('href', { timeout: 1500 }), '/contacto?servicio=poligrafo')
  await quote.click({ timeout: 5000 })
  assert.equal(page.url(), origin + '/contacto?servicio=poligrafo')
  assert.equal(await page.getByRole('heading', { level: 2, name: 'Envíanos un mensaje' }).count(), 1)
})

test('business service pages answer their own questions and retain their quote context', async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  t.after(() => browser.close())
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, isMobile: true })
  page.setDefaultTimeout(7000)
  for (const [slug, heading, label, duration, message] of [
    ['integrity-report', 'Verificación de antecedentes laborales en Ecuador', 'Verificación de antecedentes', /3 a 5 días hábiles/, /antecedentes laborales/],
    ['amitai-honestidad', 'AMITAI® Honestidad para selección de personal', 'Test de integridad laboral', /45 minutos/, /AMITAI/],
  ]) {
    await page.goto(origin + '/')
    const url = '/servicios/' + slug
    const link = page.locator('main').getByRole('link', { name: label, exact: true })
    assert.equal(await link.getAttribute('href'), url)
    await link.click()
    await page.waitForURL(origin + url)
    const title = page.locator('main h1')
    assert.equal(await title.innerText(), heading)
    await page.evaluate(() => document.fonts.ready)
    assert.ok(await title.evaluate((element) => element.scrollWidth <= element.clientWidth), heading)
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents()
    const service = schemas.map((json) => JSON.parse(json)).find((item) => item['@type'] === 'Service')
    assert.equal(service.name, heading)
    assert.equal(await page.locator('main address').count(), 0)
    const faq = page.getByRole('region', { name: 'Preguntas frecuentes' })
    const item = faq.locator('details').filter({ hasText: duration })
    await item.locator('summary').click()
    await item.getByText(duration).waitFor()
    await page.locator('main').getByRole('link', { name: 'Solicitar información' }).click()
    await page.waitForURL(origin + '/contacto?servicio=' + slug)
    await page.waitForFunction(() => document.querySelector('#subject')?.value === 'Cotización')
    assert.match(await page.locator('#message').inputValue(), message)
  }
})

for (const { name, width, height, isMobile } of viewports) {
  test(`${name}: service answers, map selection and editable quote`, async (t) => {
    const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
    t.after(() => browser.close())
    const page = await browser.newPage({ viewport: { width, height }, isMobile, hasTouch: isMobile })
    page.setDefaultTimeout(7000)
    for (const { city, hash } of offices) {
      await page.goto(origin + '/servicios/poligrafo')
      await page.getByRole('link', { name: 'Ver oficina de ' + city }).click()
      await page.waitForURL(origin + '/contacto' + hash)
      await page.getByRole('tab', { name: city, selected: true }).waitFor()
      assert.equal(await page.getByRole('tabpanel').getByRole('heading').innerText(), city)
      await page.locator('iframe[title="Mapa oficina ' + city + '"]').waitFor({ state: 'attached' })
    }
    await page.locator('footer').getByRole('link', { name: 'Quito', exact: true }).click()
    await page.getByRole('tab', { name: 'Quito', selected: true }).waitFor()
    await page.goto(origin + '/servicios/poligrafo')
    const faq = page.getByRole('region', { name: 'Preguntas frecuentes' })
    await faq.getByText('¿Cuánto dura una prueba de polígrafo de preempleo?').click()
    assert.equal(await faq.locator('details[open]').count(), 1)
    await faq.getByText(/90 y 120 minutos/).waitFor()
    await page.getByRole('link', { name: 'Cotizar prueba de polígrafo' }).click()
    await page.waitForURL(origin + '/contacto?servicio=poligrafo')
    await page.waitForFunction(() => document.querySelector('#subject')?.value === 'Cotización')
    assert.match(await page.locator('#message').inputValue(), /prueba de polígrafo/)
    await page.locator('#message').fill('Consulta de ejemplo')
    assert.equal(await page.locator('#message').inputValue(), 'Consulta de ejemplo')
    await page.goto(origin + '/contacto?servicio=desconocido')
    assert.equal(await page.locator('#message').inputValue(), '')
    assert.equal(await page.locator('#subject').inputValue(), '')
  })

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

test('the public footer and organization point to the same evaluation business', async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  t.after(() => browser.close())
  const page = await browser.newPage({ javaScriptEnabled: false })
  await page.goto(origin + '/')
  const profiles = await page.locator('footer a[href*="facebook.com"]').evaluateAll((links) => links.map((a) => a.href))
  assert.deepEqual(profiles, ['https://www.facebook.com/VerificaciondeIntegridad/'])
  const graphs = await page.locator('script[type="application/ld+json"]').allTextContents()
  const organization = graphs.flatMap((value) => JSON.parse(value)['@graph'] ?? []).find((node) => node['@type'] === 'Organization')
  assert.deepEqual(organization.sameAs.filter((url) => url.includes('facebook.com')), profiles)
})

test('local polygraph links point to visible cards and matching service locations without JS', async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  t.after(() => browser.close())
  const page = await browser.newPage({ javaScriptEnabled: false })
  page.setDefaultTimeout(3000)
  for (const { city } of offices) {
    const key = city.toLowerCase()
    await page.goto(origin + '/')
    const link = page.getByRole('link', { name: 'Polígrafo en ' + city, exact: true })
    assert.equal(await link.getAttribute('href'), '/servicios/poligrafo#poligrafo-' + key)
    assert.ok(await link.evaluate((element) => element.checkVisibility({ opacityProperty: true })), city)
    await link.click()
    const card = page.locator('article#poligrafo-' + key)
    assert.equal(await card.count(), 1)
    assert.equal(await card.getByRole('link', { name: 'Cotizar en ' + city }).getAttribute('href'),
      '/contacto?servicio=poligrafo&ciudad=' + key)
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(JSON.parse)
    const office = schemas.flatMap((schema) => schema['@graph'] ?? []).find((node) => node.address?.addressLocality === city)
    const service = schemas.find((schema) => schema['@type'] === 'Service')
    assert.ok(service.availableChannel.some((channel) => channel.serviceLocation['@id'] === office['@id']))
  }
})

for (const { name, width, height, isMobile } of viewports) {
  test(`${name}: polygraph city carries through to the editable quote, WhatsApp and map`, async (t) => {
    const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
    t.after(() => browser.close())
    const page = await browser.newPage({ viewport: { width, height }, isMobile, hasTouch: isMobile, reducedMotion: 'reduce' })
    page.setDefaultTimeout(7000)
    for (const { city } of offices) {
      const key = city.toLowerCase()
      await page.goto(origin + '/')
      const link = page.getByRole('link', { name: 'Polígrafo en ' + city, exact: true })
      if (isMobile) await link.tap()
      else await link.press('Enter')
      await page.waitForURL(origin + '/servicios/poligrafo#poligrafo-' + key)
      await page.waitForFunction((id) => {
        const card = document.getElementById(id)?.getBoundingClientRect()
        const header = document.querySelector('header')?.getBoundingClientRect()
        return card && header && card.top >= header.bottom - 1 && card.bottom <= window.innerHeight
      }, 'poligrafo-' + key)
      await page.getByRole('link', { name: 'Cotizar en ' + city }).click()
      await page.waitForURL(origin + '/contacto?servicio=poligrafo&ciudad=' + key)
      await page.waitForFunction((city) => document.querySelector('#message')?.value.includes('en ' + city), city)
      const message = await page.locator('#message').inputValue()
      assert.equal(await page.locator('#subject').inputValue(), 'Cotización')
      await page.locator('#message').fill('Consulta editada')
      const whatsapp = await page.locator('main a[href^="https://wa.me/"]').getAttribute('href')
      assert.equal(new URL(whatsapp).searchParams.get('text'), message)
      await page.getByRole('tab', { name: city, selected: true }).waitFor()
      assert.equal(await page.locator('#message').inputValue(), 'Consulta editada')
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
  })
}

test('only a valid office fragment overrides the selected quote city on the map', async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  t.after(() => browser.close())
  const page = await browser.newPage()
  page.setDefaultTimeout(4000)
  const quote = origin + '/contacto?servicio=poligrafo&ciudad=guayaquil'
  await page.goto(quote + '#desconocido')
  await page.getByRole('tab', { name: 'Guayaquil', selected: true }).waitFor()
  await page.goto(quote + '#oficina-quito')
  await page.getByRole('tab', { name: 'Quito', selected: true }).waitFor()
  assert.match(await page.locator('#message').inputValue(), /en Guayaquil/)
})
