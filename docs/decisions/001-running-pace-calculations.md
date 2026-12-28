# ADR 001: Running Pace Calculation and Stored Data

- Status: Accepted
- Date: 2026-12-28

## Context

AthleteHub stores running sessions in localStorage and calculates individual
pace values and an overall distance-weighted average pace. Running input values
must be validated precisely, and pace values must remain mathematically
consistent without floating-point rounding errors.

The running specification requires:

- Running distance to be stored and handled as kilometres.
- Running duration to be stored and handled as minutes.
- Individual pace to use duration in seconds divided by distance in kilometres.
- Overall average pace to use all valid running sessions.
- Invalid stored sessions to be excluded from calculations.

## Decision

Running distance and duration are stored as validated decimal strings. Leading
and trailing whitespace is removed, but internal whitespace is rejected.
Accepted values use standard decimal notation with a dot and no exponent
notation.

Distance supports at most two decimal places and is stored as an integer
number of hundredths of a kilometre. Duration supports at most one decimal
place and is stored as an integer number of tenths of a minute.

Decimal strings are converted directly to `BigInt`-scaled values:

- `distanceHundredths = wholeDistanceDigits * 100n + scaledFractionDigits`
- `durationTenths = wholeDurationDigits * 10n + scaledFractionDigits`

JavaScript `Number` conversion and `parseFloat` are not used while parsing or
calculating.

Individual pace calculations use integer arithmetic:

- `paceNumerator = durationTenths * 600n`
- `paceDenominator = distanceHundredths`
- Divide by `paceDenominator` to obtain an integer quotient and remainder.
- Add one to the quotient if `remainder * 2n >= paceDenominator`.

This quotient-and-remainder rule implements round-half-up to the nearest whole
second. For example, duration `550` tenths and distance `1000` hundredths
produce:

- `paceNumerator = 550n * 600n = 330000n`
- `paceDenominator = 1000n`
- quotient `330n`
- remainder `0n`
- formatted pace: `05:30 min/km`

The overall average pace is distance-weighted. It is calculated by:

- summing session duration tenths,
- summing session distance hundredths,
- applying `totalDurationTenths * 600n` as the numerator,
- using `totalDistanceHundredths` as the denominator, and
- applying the same quotient-and-remainder round-half-up rule.

Individual session paces are not rounded before aggregation.

Before any calculation, each stored running session is validated completely.
The session must be an object, have the required fields and types, contain
distance and duration in accepted decimal-string format within the specified
ranges and precision limits, and contain a valid, non-future ISO 8601 date.
Invalid, malformed, or corrupt sessions are excluded from pace and aggregate
calculations.

All integer calculations remain in `BigInt`, including totals, quotients,
remainders, and formatting splits. Minutes and seconds are split with `BigInt`
division and remainder and formatted as decimal strings without conversion to
`Number`.

## Alternatives Considered

### Store and calculate with JavaScript Number values

Rejected because decimal parsing and floating-point arithmetic can introduce
precision differences near decimal boundaries and exact half-second ties.

### Store values as decimal numbers

Rejected because decimal precision is not preserved reliably and stored values
cannot consistently retain the original decimal-place constraints.

### Round individual session paces before aggregation

Rejected because it produces an arithmetic or rounding-biased average rather
than a pace derived from total duration and total distance.

### Use language floating-point rounding

Rejected because exact half-second behavior is not portable enough for the
specified round-half-up requirement.

### Allow invalid stored sessions to enter calculations

Rejected because malformed fields could trigger exceptions or produce invalid
statistics.

## Consequences

### Positive

- Running values have unambiguous decimal precision and range validation.
- Pace calculations are deterministic and do not depend on floating-point
  representation.
- Round-half-up behavior is explicit and independently testable.
- Aggregated pace reflects total duration and total distance rather than
  rounded session averages.
- Invalid stored entries cannot affect running calculations or crash the
  application.
- `BigInt` prevents overflow of pace numerators, totals, quotients, and
  remainders in JavaScript's safe-integer range.

### Trade-offs

- Parsing and formatting require explicit decimal-string and `BigInt`
  handling.
- Stored running records must be revalidated before analytics.
- The implementation must avoid accidentally mixing `BigInt` and `Number`
  values in calculations.
