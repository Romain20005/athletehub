
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import {
  calculatePaceSeconds,
  formatPace,
  calculateSessionPace,
  calculateAveragePace
} from '../../src/domain/running/running-pace.js'

describe('Running pace calculations', () => {
  it('calculates 10 km in 55 minutes as 05:30 min/km', () => {
    const result = calculateSessionPace({
      distanceHundredths: 1000n,
      durationTenths: 550n
    })

    assert.equal(result, '05:30 min/km')
  })

  it('rounds pace half-up', () => {
    assert.equal(calculatePaceSeconds(1n, 1200n), 1n)
    assert.equal(calculatePaceSeconds(1n, 1201n), 0n)
  })

  it('formats minutes and seconds correctly', () => {
    assert.equal(formatPace(330n), '05:30 min/km')
    assert.equal(formatPace(3600n), '60:00 min/km')
    assert.equal(formatPace(65n), '01:05 min/km')
  })

  it('shows a minimum pace when rounded result is zero', () => {
    assert.equal(formatPace(0n), '<00:01 min/km')
  })

  it('calculates average pace from total duration and distance', () => {
    const sessions = [
      {
        distanceHundredths: 1000n,
        durationTenths: 550n
      },
      {
        distanceHundredths: 500n,
        durationTenths: 300n
      }
    ]

    assert.equal(calculateAveragePace(sessions), '05:40 min/km')
  })

  it('returns null when there are no sessions', () => {
    assert.equal(calculateAveragePace([]), null)
  })

  it('rejects zero distance', () => {
    assert.throws(
      () => calculatePaceSeconds(550n, 0n),
      RangeError
    )
  })

  it('rejects invalid duration types', () => {
    assert.throws(
      () => calculatePaceSeconds(550, 1000n),
      RangeError
    )
  })
})
