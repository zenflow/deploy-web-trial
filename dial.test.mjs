import assert from 'node:assert/strict'
import test from 'node:test'
import { dial } from './public/dial.mjs'

test('the sun rises on the left, peaks at noon and sets on the right', () => {
  const dawn = dial(360), noon = dial(720), dusk = dial(1080)
  assert.deepEqual([dawn.time, noon.time, dusk.time], ['06:00', '12:00', '18:00'])
  assert.ok(dawn.x < noon.x && noon.x < dusk.x)
  assert.ok(noon.y < dawn.y && Math.abs(dawn.y - dusk.y) < 0.01)
})

test('a quarter-hour step keeps leading zeros', () => {
  assert.equal(dial(555).time, '09:15')
})
