import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, bootstrapForExit } from '../lib/db.mjs'

test('私密记录三出口隔离：dashboard / export / ai 全部过滤 is_private=1', () => {
  const db = openStore(':memory:')
  try {
    seedDemoData(db)
    const full = bootstrapForExit(db, 'full')
    assert.ok(full.profiles[0].feelings.length >= 1)

    for (const exit of ['dashboard', 'export', 'ai']) {
      const stripped = bootstrapForExit(db, exit)
      for (const p of stripped.profiles) {
        assert.equal(p.feelings.length, 0, `${exit} 不得包含私密感受`)
        assert.ok(p.privateCount >= 1)
      }
    }
  } finally {
    closeStore(db)
  }
})
