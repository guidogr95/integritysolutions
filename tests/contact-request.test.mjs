import { test } from 'node:test'
import assert from 'node:assert/strict'
import { processContact } from '../src/lib/contact-request.ts'

function fixture() {
  const data = new FormData()
  data.set('name', 'Ejemplo local')
  data.set('subject', 'Cotización')
  data.set('message', 'Una consulta de prueba <b>sin envío</b>')
  data.set('email', 'fixture@example.invalid')
  return data
}

test('only acceptance with an id is a successful request; message remains text', async () => {
  let calls = 0
  const accepted = await processContact(fixture(), async mail => {
    calls++
    assert.equal(mail.replyTo, 'fixture@example.invalid')
    assert.match(mail.html, /&lt;b&gt;sin envío&lt;\/b&gt;/)
    assert.doesNotMatch(mail.html, /<b>/)
    return { data: { id: 'local' }, error: null }
  })
  assert.equal(accepted.status, 'success')
  assert.equal(calls, 1)
  for (const send of [
    async () => ({ error: { message: 'internal' }, data: null }),
    async () => ({ error: null, data: null }),
    async () => { throw new Error('internal') },
  ]) {
    const result = await processContact(fixture(), send)
    assert.equal(result.status, 'error')
    assert.doesNotMatch(result.message, /internal/)
  }
})

test('files and invalid headers never reach the mail provider', async () => {
  for (const [key, value] of [['name', new Blob(['fixture'])], ['subject', 'a\nb'], ['email', 'x@example.invalid\ny']]) {
    const form = fixture()
    form.set(key, value)
    let called = false
    const result = await processContact(form, async () => { called = true })
    assert.equal(result.status, 'validation_error')
    assert.ok(result.fieldErrors[key])
    assert.equal(called, false)
  }
})
