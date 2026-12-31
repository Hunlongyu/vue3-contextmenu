import { test, expect } from '@playwright/test'
import { fitAxis } from '../src/position'
test('prefer forward, then reverse, then clamp to viewport', () => {
  expect(fitAxis(20, -80, 100, 400)).toBe(20)
  expect(fitAxis(380, 280, 100, 400)).toBe(280)
  expect(fitAxis(140, -100, 240, 320)).toBe(74)
  expect(fitAxis(-1, -101, 100, 400)).toBe(6)
  expect(fitAxis(12, -388, 400, 400)).toBe(6)
})
