const { test } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const origin = process.env.SEO_TEST_ORIGIN ?? 'http://127.0.0.1:3000'
const slugs = ['poligrafo', 'integrity-report', 'amitai-honestidad']
const paths = ['/', '/contacto', ...slugs.map((slug) => '/servicios/' + slug)]

async function launch(t) {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  t.after(() => browser.close())
  return browser
}

test('public pages expose linked entities, real contact channels and visible HTML without JS', async t => {
  const page = await (await launch(t)).newPage({ javaScriptEnabled: false })
  const links = new Set()
  const ids = new Map()
  for (const path of paths) {
    // CSS can arrive after DOMContentLoaded on a remote preview. Both
    // responsive variants are in the HTML, only one is visible after load.
    const response = await page.goto(origin + path, { waitUntil: 'load' })
    assert.equal(response.status(), 200)
    const graph = (await page.locator('script[type="application/ld+json"]').allTextContents())
      .flatMap(s => { const node = JSON.parse(s); return node['@graph'] ?? node })
    const entity = type => graph.find(n => n['@type'] === type)
    assert.equal(entity('WebPage').isPartOf['@id'], entity('WebSite')['@id'])
    assert.equal(entity('WebSite').publisher['@id'], entity('Organization')['@id'])
    assert.ok(entity('Organization').contactPoint.some(p => p.email === 'ppadilla@integritysolutions.ec'))
    const keys = graph.map(n => n['@id']).filter(Boolean)
    assert.equal(keys.length, new Set(keys).size)
    if (path.startsWith('/servicios/')) {
      assert.equal(entity('WebPage').mainEntity['@id'], entity('Service')['@id'])
    }
    const hrefs = await page.locator('a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')))
    assert.ok(hrefs.includes('tel:+593995527732'))
    assert.ok(hrefs.includes('mailto:ppadilla@integritysolutions.ec'))
    assert.ok(hrefs.includes('https://www.linkedin.com/company/integritysolutions-ec/'))
    for (const href of hrefs) {
      const url = new URL(href, origin + path)
      if (url.origin === origin) links.add(url.pathname + url.hash)
    }
    ids.set(path, await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id)))
    if (path !== '/') continue
    const stats = page.locator('section[aria-label="Estadísticas"]')
    assert.match(await stats.innerText(), /50,000\+/)
    const first = stats.locator('li').first()
    assert.equal(await first.evaluate(el => getComputedStyle(el).opacity), '1')
    assert.ok(hrefs.includes('https://aippolygraph.org/'))
    assert.equal(await page.locator('#nosotros').getByText('Servicios destacados').locator('..').locator('p').first().innerText(), '3')
    await page.locator('details summary').first().click({ timeout: 3000 })
    assert.equal(await page.locator('details[open]').count(), 1)
  }
  for (const link of links) {
    const [path, hash] = link.split('#')
    assert.ok(ids.has(path) && (!hash || ids.get(path).includes(hash)), link)
  }
})

for (const javaScriptEnabled of [true, false]) {
  test('keyboard services CTA clears sticky header, JavaScript ' + javaScriptEnabled, async t => {
    const browser = await launch(t)
    for (const width of [320, 390, 768, 1440]) {
      const page = await browser.newPage({ javaScriptEnabled, viewport: { width, height: 844 } })
      await page.goto(origin + '/')
      const cta = page.getByRole('link', { name: 'Conocer nuestros servicios' })
      assert.equal(await cta.getAttribute('href'), '#servicios')
      await page.evaluate(() => document.fonts.ready)
      await cta.press('Enter')
      await page.waitForURL(origin + '/#servicios', { timeout: 4500 })
      // requestAnimationFrame polling is suspended when scripting is disabled.
      const deadline = Date.now() + 5000
      const arrived = () => page.locator('#servicios h2').evaluate(title => {
        const top = title.getBoundingClientRect().top
        return top >= document.querySelector('body header').getBoundingClientRect().bottom &&
          top < innerHeight && title.checkVisibility({ opacityProperty: true })
      })
      while (!(await arrived()) && Date.now() < deadline) await page.waitForTimeout(100)
      assert.ok(await arrived(), String(width))
      await page.close()
    }
  })
}

test('service header and floating WhatsApp retain only the approved service context', async t => {
  const page = await (await launch(t)).newPage({ viewport: { width: 1440, height: 900 } })
  for (const slug of slugs) {
    await page.goto(origin + '/servicios/' + slug)
    const path = '/contacto?servicio=' + slug
    const link = page.getByRole('link', { name: 'Solicitar evaluación', exact: true }).first()
    assert.equal(await link.getAttribute('href'), path)
    const wa = new URL(await page.locator('a[aria-label="Contactar por WhatsApp"]').getAttribute('href'))
    await link.click()
    await page.waitForURL(origin + path)
    await page.waitForFunction(() => document.querySelector('#message')?.value.includes('cotizar'))
    assert.equal(wa.pathname, '/593995527670')
    assert.equal(wa.searchParams.get('text'), await page.locator('#message').inputValue())
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://www.integritysolutions.ec/contacto')
  }
})

test('mobile menu and office tabs respond to the keyboard', async t => {
  const page = await (await launch(t)).newPage({ viewport: { width: 390, height: 844 } })
  page.setDefaultTimeout(6000)
  await page.goto(origin + '/servicios/amitai-honestidad')
  const menu = page.getByRole('button', { name: 'Abrir menú' })
  await menu.click()
  const dialog = page.getByRole('dialog')
  assert.equal(await dialog.getByText('Solicitar evaluación').getAttribute('href'), '/contacto?servicio=amitai-honestidad')
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  assert.ok(await menu.evaluate(el => el === document.activeElement))
  await page.goto(origin + '/contacto')
  await page.getByRole('tab', { name: 'Quito' }).press('ArrowRight')
  await page.getByRole('tab', { name: 'Guayaquil', selected: true }).waitFor()
  await page.keyboard.press('Home')
  await page.getByRole('tab', { name: 'Quito', selected: true }).waitFor()
})

test('counters animate on entry, with final values retained for reduced motion', async t => {
  const browser = await launch(t)
  for (const reducedMotion of ['reduce', 'no-preference']) {
    const page = await browser.newPage({ reducedMotion })
    await page.goto(origin + '/')
    const section = page.locator('section[aria-label="Estadísticas"]')
    const count = section.locator('li p').first()
    await page.evaluate(() => document.fonts.ready)
    await count.evaluate(el => {
      window.samples = []
      new MutationObserver(() => window.samples.push(el.innerText)).observe(el, {
        childList: true, characterData: true, subtree: true,
      })
      el.scrollIntoView({ behavior: 'instant', block: 'center' })
    })
    await page.waitForTimeout(2600)
    assert.equal(await count.innerText(), '50,000+')
    assert.equal(await page.evaluate(() => window.samples.some(n => n !== '50,000+')), reducedMotion === 'no-preference')
    await page.close()
  }
})

test('narrow touch devices reach services after the entrance animation', async t => {
  const browser = await launch(t)
  for (const width of [320, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true })
    await page.goto(origin + '/')
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1550)
    const cta = page.getByRole('link', { name: 'Conocer nuestros servicios' })
    const button = await cta.boundingBox()
    const metrics = await page.locator('ul[aria-label="Estadísticas clave"] li').first().boundingBox()
    assert.ok(metrics.y >= button.y + button.height)
    await cta.tap({ timeout: 3000 })
    await page.waitForURL(origin + '/#servicios', { timeout: 5000 })
    await page.close()
  }
})

test('direct quotes keep their service before hydration and header links preserve edits', async t => {
  const browser = await launch(t)
  const url = origin + '/contacto?servicio=amitai-honestidad'
  for (const javaScriptEnabled of [false, true]) {
    const page = await browser.newPage({ javaScriptEnabled, viewport: { width: 1440, height: 900 } })
    page.setDefaultTimeout(6000)
    await page.goto(url)
    const message = page.locator('#message')
    assert.match(await message.inputValue(), /AMITAI/)
    const wa = await page.locator('main a[href^="https://wa.me/"]').getAttribute('href')
    assert.equal(new URL(wa).searchParams.get('text'), await message.inputValue())
    await message.fill('Prueba local sin envío')
    await page.getByRole('link', { name: 'Solicitar evaluación', exact: true }).first().click()
    await page.waitForURL(url + '#cotizacion')
    assert.equal(await message.inputValue(), 'Prueba local sin envío')
    assert.equal(await page.locator('#subject').inputValue(), 'Cotización')
    await page.close()
  }
})

test('tablet counter figures stay separated and FAQ links open below the header', async t => {
  const browser = await launch(t)
  for (const javaScriptEnabled of [true, false]) {
    const page = await browser.newPage({ javaScriptEnabled, reducedMotion: 'reduce' })
    page.setDefaultTimeout(6000)
    await page.goto(origin + '/')
    await page.evaluate(() => document.fonts.ready)
    for (const width of [640, 720, 768, 1024]) {
      await page.setViewportSize({ width, height: 900 })
      const boxes = await page.locator('section[aria-label="Estadísticas"] ul.grid li p:first-child').evaluateAll(els =>
        els.map(el => {
          const range = document.createRange()
          range.selectNodeContents(el)
          const { left, right } = range.getBoundingClientRect()
          return { left, right }
        }))
      assert.equal(boxes.length, 3)
      assert.ok(boxes[0].right < boxes[1].left && boxes[1].right < boxes[2].left, String(width))
    }
    await page.goto(origin + '/servicios/amitai-honestidad')
    await page.locator('summary').last().click()
    await page.locator('a[href$="#alcance"]').click()
    await page.waitForURL(origin + '/servicios/integrity-report#alcance')
    await page.waitForTimeout(1600)
    const answer = await page.locator('details[open] #alcance').boundingBox()
    const header = await page.locator('body header').first().boundingBox()
    assert.ok(answer && answer.y >= header.y + header.height && answer.y < 900)
    await page.close()
  }
})
