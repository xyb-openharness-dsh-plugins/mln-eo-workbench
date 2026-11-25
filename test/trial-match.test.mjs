import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const sandbox = { window: {} }
sandbox.globalThis = sandbox.window
runInNewContext(readFileSync(join(ROOT, 'public/trial-match.js'), 'utf8'), sandbox)
const M = sandbox.window.MlnEoTrialMatch

test('35 号临床试验匹配：健康人群/预防性疫苗硬性排除 pct=0，合规 FGFR1 试验高匹配', () => {
  const healthyItems = M.items({
    title: 'Phase 1 Study in Healthy Volunteers for Prophylactic Vaccine Immunogenicity',
    conditions: ['Healthy Volunteers', 'Hypereosinophilic Syndrome'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
  }, { type: 'interventional', region: 'all', subtype: 'mln_fgfr1' })
  const healthyScore = M.score(healthyItems)
  assert.equal(healthyScore.pct, 0)
  assert.equal(healthyScore.tier, '硬性条件不满足')

  const fgfrItems = M.items({
    title: 'Olverembatinib for FGFR1-rearranged Neoplasms',
    conditions: ['FGFR1-rearranged Neoplasms', 'Myeloid/Lymphoid Neoplasms with Eosinophilia'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
    isMlnTkSpecific: true,
  }, { type: 'interventional', region: 'china', subtype: 'mln_fgfr1' })
  const fgfrScore = M.score(fgfrItems)
  assert.equal(fgfrScore.pct, 100)
  assert.equal(fgfrScore.tier, '字段都对得上')
  assert.ok(fgfrScore.unknown >= 1)
})
