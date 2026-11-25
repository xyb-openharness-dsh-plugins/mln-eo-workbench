import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite CRUD：演示播种、新建真实档案、录入治疗/检验/医院并删除非演示档案', () => {
  const db = openStore(':memory:')
  try {
    const seedRes = seedDemoData(db)
    assert.equal(seedRes.profiles, 2)
    const created = createSubject(db, { name: '陆先生', ageYears: 40, meta: 'FIP1L1::PDGFRA 个人随访' })
    assert.ok(created.profileKey.startsWith('local-'))

    const tr = addRecord(db, {
      kind: 'treatment',
      profileKey: created.profileKey,
      payload: { courseKind: 'imatinib', title: '伊马替尼 100mg qd', startDate: '2026-11-20', statusText: '进行中' },
    })
    assert.equal(tr.ok, true)

    const lab = addRecord(db, {
      kind: 'lab',
      profileKey: created.profileKey,
      payload: { metricKey: 'AEC', date: '2026-11-20', value: 0.32, unit: '×10⁹/L' },
    })
    assert.equal(lab.ok, true)

    const hosp = saveHospital(db, { profileKey: created.profileKey, name: '血液病医院', dept: '血液科' })
    assert.equal(hosp.ok, true)

    const boot = readBootstrap(db)
    const found = boot.profiles.find((p) => p.id === created.profileKey)
    assert.equal(found.treatments.length, 1)
    assert.equal(found.labs.length, 1)
    assert.equal(found.hospitals.length, 1)

    const denyDemo = deleteSubject(db, 'profile-a')
    assert.equal(denyDemo.deleted, null)
    const delReal = deleteSubject(db, created.profileKey)
    assert.equal(delReal.deleted, created.profileKey)
  } finally {
    closeStore(db)
  }
})
