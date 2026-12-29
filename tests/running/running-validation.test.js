
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { validateRunningSession } from '../../src/domain/running/running-validation.js'

const TODAY = '2026-12-29'

describe('Running session validation', () => {
  it('accepts a valid running session', () => {
    const result = validateRunningSession({
      date: '2026-12-20',
      distance: '10.25',
      duration: '55.5'
    }, TODAY)

    assert.equal(result.valid, true)
    assert.equal(result.values.distanceHundredths, 1025n)
    assert.equal(result.values.durationTenths, 555n)
  })

  it('accepts the minimum distance and duration', () => {
    const result = validateRunningSession({
      date: '2026-12-20',
      distance: '0.01',
      duration: '0.1'
    }, TODAY)

    assert.equal(result.valid, true)
  })

  it('accepts the maximum distance and duration', () => {
    const result = validateRunningSession({
      date: '2026-12-20',
      distance: '500.00',
      duration: '1440.0'
    }, TODAY)

    assert.equal(result.valid, true)
  })

  it('rejects a future date', () => {
    const result = validateRunningSession({
      date: '2026-12-30',
      distance: '10',
      duration: '55'
    }, TODAY)

    assert.equal(result.valid, false)
    assert.ok(result.errors.date)
  })

  it('rejects invalid calendar dates', () => {
    const result = validateRunningSession({
      date: '2026-02-30',
      distance: '10',
      duration: '55'
    }, TODAY)

    assert.equal(result.valid, false)
    assert.ok(result.errors.date)
  })

  it('rejects invalid decimal formats', () => {
    const invalidValues = ['10,5', '.5', '10.', '+10', '1e3']

    for (const distance of invalidValues) {
      const result = validateRunningSession({
        date: '2026-12-20',
        distance,
        duration: '55'
      }, TODAY)

      assert.equal(result.valid, false, `Should reject ${distance}`)
      assert.ok(result.errors.distance)
    }
  })

  it('rejects values with too many decimal places', () => {
    const result = validateRunningSession({
      date: '2026-12-20',
      distance: '10.123',
      duration: '55.55'
    }, TODAY)

    assert.equal(result.valid, false)
    assert.ok(result.errors.distance)
    assert.ok(result.errors.duration)
  })

  it('rejects values outside the allowed ranges', () => {
    const result = validateRunningSession({
      date: '2026-12-20',
      distance: '500.01',
      duration: '1440.1'
    }, TODAY)

    assert.equal(result.valid, false)
    assert.ok(result.errors.distance)
    assert.ok(result.errors.duration)
  })

  it('rejects missing or invalid session data', () => {
    const result = validateRunningSession(null, TODAY)

    assert.equal(result.valid, false)
    assert.ok(result.errors.session)
  })
})
