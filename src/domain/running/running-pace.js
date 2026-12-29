
/**
 * Calculates running pace in seconds per kilometre.
 * Uses integer arithmetic and round-half-up.
 *
 * @param {bigint} durationTenths - Duration in tenths of a minute.
 * @param {bigint} distanceHundredths - Distance in hundredths of a kilometre.
 * @returns {bigint} Rounded seconds per kilometre.
 */
export function calculatePaceSeconds(durationTenths, distanceHundredths) {
  if (
    typeof durationTenths !== 'bigint' ||
    typeof distanceHundredths !== 'bigint' ||
    durationTenths <= 0n ||
    distanceHundredths <= 0n
  ) {
    throw new RangeError('Duration and distance must be positive BigInt values.')
  }

  const numerator = durationTenths * 600n

  // Round half-up using quotient and remainder.
  const quotient = numerator / distanceHundredths
  const remainder = numerator % distanceHundredths

  return quotient + (remainder * 2n >= distanceHundredths ? 1n : 0n)
}

/**
 * Formats a pace as MM:SS min/km.
 *
 * @param {bigint} paceSeconds - Rounded pace in seconds per kilometre.
 * @returns {string} Formatted pace.
 */
export function formatPace(paceSeconds) {
  if (typeof paceSeconds !== 'bigint' || paceSeconds < 0n) {
    throw new RangeError('Pace must be a non-negative BigInt value.')
  }

  if (paceSeconds === 0n) {
    return '<00:01 min/km'
  }

  const minutes = paceSeconds / 60n
  const seconds = paceSeconds % 60n

  const formattedMinutes = minutes.toString().padStart(2, '0')
  const formattedSeconds = seconds.toString().padStart(2, '0')

  return `${formattedMinutes}:${formattedSeconds} min/km`
}

/**
 * Calculates the pace of a complete running session.
 *
 * @param {{durationTenths: bigint, distanceHundredths: bigint}} session
 * @returns {string} Formatted pace.
 */
export function calculateSessionPace(session) {
  const paceSeconds = calculatePaceSeconds(
    session.durationTenths,
    session.distanceHundredths
  )

  return formatPace(paceSeconds)
}

/**
 * Calculates the distance-weighted average pace of multiple sessions.
 *
 * @param {Array<{durationTenths: bigint, distanceHundredths: bigint}>} sessions
 * @returns {string} Formatted average pace.
 */
export function calculateAveragePace(sessions) {
  if (!Array.isArray(sessions) || sessions.length === 0) {
    return null
  }

  let totalDurationTenths = 0n
  let totalDistanceHundredths = 0n

  for (const session of sessions) {
    if (
      typeof session.durationTenths !== 'bigint' ||
      typeof session.distanceHundredths !== 'bigint' ||
      session.durationTenths <= 0n ||
      session.distanceHundredths <= 0n
    ) {
      throw new RangeError('Every session must have positive BigInt values.')
    }

    totalDurationTenths += session.durationTenths
    totalDistanceHundredths += session.distanceHundredths
  }

  const averagePaceSeconds = calculatePaceSeconds(
    totalDurationTenths,
    totalDistanceHundredths
  )

  return formatPace(averagePaceSeconds)
}
