import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vault } from '../../src/core/vault'

test('a delayed playhead survives local choices and acknowledgements but yields to a newer edit of that record', () => {
  const db = new Vault(),
    key = 'first-position'
  const current = db.currentWriter(key)
  assert(db.put(key, 0.2))
  assert(db.put(key, 0.35))
  assert(current())
  const before = db.entry(key)!
  const other = { key: 'minutes', value: 5, rev: 'other', at: before.at + 1 }
  assert.equal(db.merge([other]), 1)
  assert(current())
  assert.equal(db.merge([before]), 0)
  assert.equal(db.merge([{ ...before, at: before.at - 1, value: 0.1, rev: 'older' }]), 0)
  assert(current())
  const also = db.currentWriter(key)
  assert.equal(db.merge([{ ...before, at: before.at + 1, value: 0.85, rev: 'newer' }], true), 1)
  assert(!current() && !also())
  const resumed = db.currentWriter(key)
  assert(!current() && resumed())
  assert.equal(db.get(key), 0.85)
})

test('a cleared workspace and a returning account cannot revive an old playhead', async () => {
  const db = new Vault(),
    key = 'first-position'
  const stale = db.currentWriter(key)
  await db.clear()
  assert(!stale())
  const guest = db.currentWriter(key)
  await db.switchTo('test-account-01')
  assert(!guest())
  const account = db.currentWriter(key)
  assert(db.put(key, 0.73))
  const confirmed = db.entry(key)!
  assert.equal(db.merge([confirmed], true), 1)
  assert(account())
  await db.switchTo('guest')
  assert(!guest() && !account())
  assert(!db.get(key))
})
