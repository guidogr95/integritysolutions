import { test } from 'node:test'
import assert from 'node:assert/strict'
import { companyYears, heroDestination } from '../src/lib/homepage.ts'
import { sitemapEntries } from '../src/lib/sitemap.ts'

test('counts completed company anniversaries in mainland Ecuador', () => {
  assert.equal(companyYears(new Date('2026-06-23T04:59:59Z')), 17)
  assert.equal(companyYears(new Date('2026-06-23T05:00:00Z')), 18)
  assert.equal(companyYears(new Date('2027-06-23T05:00:00Z')), 19)
})

test('only the obsolete services CTA and its missing href use the services target', () => {
  const label = 'Conocer nuestros servicios'
  assert.equal(heroDestination(label, '#nosotros'), '#servicios')
  assert.equal(heroDestination(label), '#servicios')
  assert.equal(heroDestination(label, '/contacto'), '/contacto')
  assert.equal(heroDestination('Conózcanos', '#nosotros'), '#nosotros')
})

test('a valid CMS edit alone cannot date the page; first document controls indexing', () => {
  const docs = [
    { url: '/', _updatedAt: '2026-04-05T12:00:00Z' },
    { url: '/contacto', _updatedAt: 'invalid' },
    { url: '/servicios/a', noIndex: true }, { url: '/servicios/a' },
    { url: '/servicios/b' }, { url: '/servicios/b' },
  ]
  const expected = [{url:'/'}, {url:'/contacto'}, {url:'/servicios/b'}]
  assert.deepEqual(sitemapEntries(docs), expected)
  assert.deepEqual(sitemapEntries(docs), expected)
})

import { reviewedCopy } from '../src/lib/sanity/reviewed-copy.ts'

test('published corrections stop when an editor replaces the audited value', () => {
  const original = 'Mide la probabilidad estadística de permanencia y rotación temprana'
  assert.doesNotMatch(reviewedCopy(original), /permanencia/)
  assert.equal(reviewedCopy(original + ' (nuevo)'), original + ' (nuevo)')
  assert.equal(reviewedCopy(undefined), undefined)
})
