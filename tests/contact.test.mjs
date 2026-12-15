import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DEFAULT_WHATSAPP_MESSAGE, whatsappUrl } from '../src/lib/contact.ts'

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
