import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, tableNames } from '../lib/db.mjs'

test('Schema 迁移建表完整（含 MLN-TK 7 张专科临床实体表）', () => {
  const db = openStore(':memory:')
  try {
    const names = tableNames(db)
    for (const required of [
      'subjects', 'metric_defs', 'lab_results',
      'mln_fusion_genetics', 'organ_cardiac_assessments', 'treatment_courses',
      'cardiac_organ_logs', 'fgfr_phos_eye_logs', 'spleen_blood_logs', 'hsct_bridge_logs',
      'feelings_logs', 'visit_prep_items', 'trials_matches', 'reports', 'hospitals', 'documents',
    ]) {
      assert.ok(names.includes(required), `缺少表 ${required}`)
    }
  } finally {
    closeStore(db)
  }
})
