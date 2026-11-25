import test from 'node:test'
import assert from 'node:assert/strict'
import { PANEL, AGENT_PANE, assertPanelConfig } from '../lib/layout.js'
import { version, displayVersion } from '../lib/version.js'

test('版本与面板布局契约：businessWidth + AGENT_PANE.default = 1 且版本非空', () => {
  assert.equal(assertPanelConfig(PANEL), true)
  assert.equal(PANEL.customFrame, true)
  assert.equal(PANEL.businessWidth + AGENT_PANE.default, 1)
  assert.match(version, /^\d+\.\d+\.\d+/)
  assert.equal(displayVersion, 'v' + version)
})
