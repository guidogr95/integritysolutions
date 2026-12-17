import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DEFAULT_WHATSAPP_MESSAGE, quoteMessage, serviceContactUrl, whatsappUrl } from '../src/lib/contact.ts'
import { officeMap, polygraphOffices } from '../src/lib/office-contact.ts'

test('normalizes a formatted international number and encodes the complete message', () => {
  const url = new URL(whatsappUrl('+593 (99) 552-7670'))
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/593995527670')
  assert.equal(url.searchParams.get('text'), DEFAULT_WHATSAPP_MESSAGE)
})

test('supports a custom message and rejects an empty number', () => {
  assert.equal(new URL(whatsappUrl('593995527670', '¿Información & asesoría?')).searchParams.get('text'), '¿Información & asesoría?')
  assert.throws(() => whatsappUrl(' + '), /phone number/)
})

test('scopes city quotes to the two polygraph offices and never echoes arbitrary input', () => {
  for (const city of ['Quito', 'Guayaquil']) {
    const key = city.toLowerCase()
    assert.equal(serviceContactUrl('poligrafo', key), '/contacto?servicio=poligrafo&ciudad=' + key)
    assert.ok(quoteMessage('poligrafo', key).includes('en ' + city))
  }
  for (const key of ['texto libre', 'constructor', '__proto__', null, '']) {
    assert.equal(quoteMessage('poligrafo', key), quoteMessage('poligrafo'))
    assert.equal(serviceContactUrl('poligrafo', key), '/contacto?servicio=poligrafo')
  }
  assert.equal(quoteMessage('integrity-report', 'quito'), quoteMessage('integrity-report'))
  assert.equal(serviceContactUrl('otra', 'quito'), '/contacto')
  assert.equal(quoteMessage(null, 'guayaquil'), undefined)
})

test('omits missing, ambiguous or unrecognized offices and unreviewed maps', () => {
  const one = { _key: '1', city: ' Quito ', addressLine1: 'Calle de ejemplo' }
  assert.deepEqual(polygraphOffices([one, { ...one, _key: '2', city: 'QUITO' }]), [])
  assert.deepEqual(polygraphOffices([{ _key: '3', city: 'Guayaquil' }, { ...one, city: 'Otra' }]), [])
  assert.equal(officeMap({ ...one, mapEmbedUrl: 'https://example.com/' }), undefined)
  assert.equal(polygraphOffices([one])[0].sectionId, 'poligrafo-quito')
})
