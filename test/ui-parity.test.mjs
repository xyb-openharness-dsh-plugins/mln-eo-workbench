import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { FILES, expected, OUT } from '../scripts/migrate-public.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

test('ui-parity：public/ 10 件与 prototypes/v0.1 定点移植产物一致且含 window.MLNEO_APP', () => {
  for (const f of FILES) {
    const pub = readFileSync(join(OUT, f), 'utf8')
    assert.equal(pub, expected(f), `public/${f} 与定点移植不一致`)
  }
  const appJs = readFileSync(join(ROOT, 'public/app.js'), 'utf8')
  assert.match(appJs, /window\.MLNEO_APP/)
  assert.match(appJs, /\[eosipal\]/)
})
