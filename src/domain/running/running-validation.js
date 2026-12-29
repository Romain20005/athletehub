
const DECIMAL_PATTERN = /^\d+(?:\.\d+)?$/

function parseDecimal(value, maxDecimals) {
  if (typeof value !== 'string') {
    return null
  }

  const input = value.trim()

  if (!DECIMAL_PATTERN.test(input)) {
    return null
  }

  const decimalPart = input.split('.')[1] ?? ''

  if (decimalPart.length > maxDecimals) {
    return null
  }

  return input
}

function toScaledInteger(value, scale) {
  const [whole, fraction = ''] = value.split('.')
  const paddedFraction = fraction.padEnd(scale, '0')

  return BigInt(whole) * (10n ** BigInt(scale)) +
    BigInt(paddedFraction || '0')
}

function isValidDate(value, today) {
  if (typeof value !== 'string') {
    return false
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }

  const date = new Date(`${value}T00:00:00.000Z`)

  if (Number.isNaN(date.getTime())) {
    return false
  }

  if (date.toISOString().slice(0, 10) !== value) {
    return false
  }

  return value <= today
}

export function validateRunningSession(input, today) {
  const errors = {}

  if (!input || typeof input !== 'object') {
    return {
      valid: false,
      errors: {
        session: 'Invalid session data.'
      }
    }
  }

  if (!isValidDate(input.date, today)) {
    errors.date = 'Enter a valid date that is not in the future.'
  }

  const distance = parseDecimal(input.distance, 2)

  if (distance === null) {
    errors.distance = 'Enter a valid distance with up to 2 decimals.'
  } else {
    const scaledDistance = toScaledInteger(distance, 2)

    if (scaledDistance < 1n || scaledDistance > 50000n) {
      errors.distance = 'Distance must be between 0.01 and 500.00 km.'
    }
  }

  const duration = parseDecimal(input.duration, 1)

  if (duration === null) {
    errors.duration = 'Enter a valid duration with up to 1 decimal.'
  } else {
    const scaledDuration = toScaledInteger(duration, 1)

    if (scaledDuration < 1n || scaledDuration > 14400n) {
      errors.duration = 'Duration must be between 0.1 and 1440.0 minutes.'
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      valid: false,
      errors
    }
  }

  return {
    valid: true,
    errors: {},
    values: {
      date: input.date,
      distanceHundredths: toScaledInteger(distance, 2),
      durationTenths: toScaledInteger(duration, 1)
    }
  }
}
