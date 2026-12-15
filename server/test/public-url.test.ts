import { test } from 'node:test'
import assert from 'node:assert/strict'
import { botAgent } from '../src/publicUrl.js'

test('the link previewer names this server, or only itself', () => {
  assert.equal(botAgent('https://taskalignly.com'), 'TaskalignlyBot/1.0 (+https://taskalignly.com)')
  assert.equal(botAgent('https://taskalignly.example.org'), 'TaskalignlyBot/1.0 (+https://taskalignly.example.org)')
  assert.equal(botAgent(''), 'TaskalignlyBot/1.0')
})
