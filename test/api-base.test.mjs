import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeApiBase, validateApiBase, buildApiUrl, guardStartupApiBase, detectForm } from '../lib/api-base.js'

test('apiBase 契约：独立态与宿主态路径拼接及非法 /api 结尾拦截', () => {
  assert.equal(normalizeApiBase(''), '')
  assert.equal(normalizeApiBase('/api/mln-eo/'), '/api/mln-eo')
  assert.equal(validateApiBase('/api/mln-eo').ok, true)
  assert.equal(validateApiBase('/api').ok, false)
  assert.equal(validateApiBase('https://evil.example/api/mln-eo').ok, false)
  assert.equal(buildApiUrl('', '/api/bootstrap'), '/api/bootstrap')
  assert.equal(buildApiUrl('/api/mln-eo', '/api/bootstrap'), '/api/mln-eo/api/bootstrap')
  assert.equal(detectForm(''), 'standalone')
  assert.equal(detectForm('/api/mln-eo'), 'hosted')
  assert.equal(guardStartupApiBase('/api').ok, false)
})
