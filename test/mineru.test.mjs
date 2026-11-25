import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveMineruToken, importFiles, enqueue, parseJob, extractObservationCandidates } from '../dsh/mineru.js'

test('MinerU 六部件：密钥文件优先于环境变量，文本抽取 MLN-TK 核心指标', () => {
  const fromFile = resolveMineruToken({
    readFileFn: () => 'file-secret-1234',
    env: { MINERU_TOKEN: 'env-secret-9999' },
  })
  assert.equal(fromFile.source, 'file')
  assert.equal(fromFile.token, 'file-secret-1234')

  const fromEnv = resolveMineruToken({
    readFileFn: () => null,
    env: { MINERU_TOKEN: 'env-secret-9999' },
  })
  assert.equal(fromEnv.source, 'env')

  const batch = importFiles([{ name: 'aec.txt', size: 200 }, { name: 'report.pdf', size: 1024 }, { name: 'bad.exe', size: 10 }])
  assert.equal(batch.accepted.length, 2)
  assert.equal(batch.rejected.length, 1)

  const q = enqueue(batch)
  const pdfJob = q.jobs.find((j) => j.channel === 'mineru-cloud')
  assert.equal(parseJob(pdfJob, { token: null }).status, 'needsSetup')

  const cands = extractObservationCandidates('2026-11-20\n外周血AEC: 0.25 ×10⁹/L\n血磷: 1.42 mmol/L\nhs-cTnI: 6.4 ng/L')
  assert.equal(cands.length, 3)
  assert.deepEqual(cands.map((c) => c.payload.metricCode), ['AEC', 'SERUM_PHOS', 'HS_CTNI'])
})
