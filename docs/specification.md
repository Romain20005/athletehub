
# AthleteHub – Project Specification

## 1. Project Overview

AthleteHub is a browser-based running performance and training management platform designed for recreational and intermediate runners.

The application allows users to manage their running sessions, monitor their training progress and analyze their performance through an interactive dashboard.

The application runs entirely in the browser and stores user data locally using localStorage.

## 2. Target Audience

AthleteHub targets recreational and intermediate runners who want to track their running activities and monitor their performance over time.

The application focuses exclusively on running.

## 3. Project Objectives

The main objectives are:

- Allow users to register and manage running sessions.
- Calculate useful running performance statistics.
- Track total and weekly running distances.
- Calculate individual and overall average running pace.
- Store data between browser sessions.
- Provide a responsive and accessible user interface.

## 4. Visual Identity

AthleteHub uses the Electric Athlete visual identity.

Design characteristics:

- Dark navy and almost-black backgrounds.
- Electric violet and purple accent colors.
- White and light-grey typography.
- Subtle animations and transitions.
- Responsive layouts for desktop and mobile devices.


## 5. Functional Requirements

### 5.1 Dashboard

The dashboard displays:

- Total running distance.
- Number of running sessions.
- Recent running activities.

Recent running activities are sorted newest first.

### 5.2 Running Manager

Users can:

- Add a running session.
- View running session details.
- Edit an existing running session.
- Delete a running session.

Each running session contains:

- Unique ID.
- Date (ISO 8601 format: YYYY-MM-DD).
- Distance in kilometres.
- Duration in minutes.

Validation rules:

- Distance must be between 0.01 and 500.00 km.
- Distance supports a maximum of two decimal places.
- Duration must be between 0.1 and 1440.0 minutes.
- Duration supports a maximum of one decimal place.
- Future dates are not allowed.
- Numeric input must follow the accepted decimal format.

The application automatically calculates the pace of each running session.

### 5.3 Running Calculations

The application provides business logic for:

- Total running distance.
- Weekly running distance.
- Individual running session pace.
- Overall distance-weighted average running pace.

These calculations are implemented independently of the user interface.



## 6. Business Rules

Business logic must be separated from presentation code and implemented in dedicated JavaScript modules.

### Rule 1: Running Pace

Average running pace is calculated by dividing the running duration in seconds by the distance in kilometres.

Formula:

`paceInSeconds = (durationInMinutes * 60) / distanceInKm`

The result is rounded to the nearest whole second.

The displayed pace uses the format:

`MM:SS min/km`

Example:

- Distance: 10 km
- Duration: 55 minutes
- Calculated pace: 05:30 min/km

A running session with a distance or duration equal to zero, negative values or invalid numerical values is rejected.

The calculation must be implemented in a dedicated business logic module, separate from presentation code.

### Rule 2: Weekly Running Distance

The application calculates the total running distance for a calendar week.

Formula:

`weeklyDistance = sum of all running distances within that week`

The week starts on Monday and ends on Sunday.


### Rule 4: Overall Average Running Pace

Overall average running pace is calculated using all selected valid running sessions.

Formula:

`overallAveragePace = totalDurationInSeconds / totalDistanceInKm`

This is a distance-weighted average, not the arithmetic mean of individual session paces.

Individual session paces must not be rounded before aggregation.

The application first adds the total duration and total distance, then calculates and rounds the final average pace.

If there are no valid running sessions, no average pace is displayed.

The calculation must use the same integer-based arithmetic and rounding rules defined in the running pace requirements.

## 7. Data Management

The application uses localStorage to store running training data.

Requirements:

- Data must remain available after refreshing the browser.
- Users must be able to create, read, update and delete running sessions.
- Example running data must be available on the first visit.
- Invalid or corrupted stored data must not crash the application.

### Running Input Validation

- Distance must be a finite number between 0.01 and 500.00.
- Distance must have at most two decimal places.
- Duration must be a finite number between 0.1 and 1440.0.
- Duration must have at most one decimal place.
- Date must be a valid ISO 8601 calendar date.
- Future dates are rejected.
- Invalid values must produce a field-specific error message.
- Invalid submissions must not be saved to localStorage.

### Accepted Numeric Input Format

The application accepts numeric input as strings.

The accepted decimal format is:

- One or more digits.
- Optionally followed by a decimal point and one or more digits.

Examples:
- "10" is valid.
- "10.00" is valid.
- "0.01" is valid.
- ".5" is invalid.
- "10." is invalid.
- "+10" is invalid.
- "1e3" is invalid.
- "10,5" is invalid.

Leading and trailing whitespace is removed before validation.

Internal whitespace is rejected.

Decimal precision is checked on the trimmed original input string.

### Stored Running Values

Running sessions are persisted in browser localStorage through the running repository.

Validated distance and duration values are converted into scaled BigInt values for internal calculations.

The storage module supports JSON serialization and restoration of BigInt values.

Missing data and malformed JSON are handled through fallback values in the storage module.

Incoming running sessions are validated before they are added or updated.

### Running Edge Cases

- Minimum allowed running distance: 0.01 km.
- Maximum allowed running distance: 500.00 km.
- Minimum allowed duration: 0.1 minutes.
- Maximum allowed duration: 1440.0 minutes.
- Distance with more than two decimal places.
- Duration with more than one decimal place.
- Non-numeric values.
- NaN and Infinity values.
- Running sessions with invalid dates.
- Running sessions dated in the future.
- Pace calculations requiring rounding.


## 10. Technical Requirements

- HTML5 for page structure.
- CSS3 for styling and responsive layouts.
- Vanilla JavaScript for application functionality.
- Vite as development and build tool.
- localStorage for persistent browser storage.
- Node.js for running automated tests.
- Vitest for automated testing.
- Git and GitHub for version control.

## 11. Testing Requirements

Automated tests must cover the implemented business logic and data operations.

Tests cover:

- Running input validation.
- Distance and duration boundary values.
- Individual running pace calculations.
- Pace formatting and rounding.
- Overall average running pace calculations.
- Weekly running distance calculations.
- Dashboard statistics.
- Running session CRUD operations.
- Data persistence.
- Seed data initialization.

Tests must be executable using a single documented command.

### Running Test Requirements

Tests must independently verify:

- Distance validation.
- Duration validation.
- Individual session pace calculation.
- Pace formatting.
- Overall average pace calculation.

Each business logic function must be testable independently from the user interface.

## 12. Out of Scope

The following features are outside the current project scope:

- Strength training management.
- Gym workout tracking.
- Personal records management.
- Interactive performance charts.
- User authentication.
- Cloud synchronization.
- Social networking.
- Live GPS tracking.
- External fitness device integration.
- Online payments.
- Backend services and external APIs.


## 13. Project Highlight

AthleteHub is a running performance and training management platform.

Its main strength is transforming user-entered running data into meaningful performance statistics through an interactive dashboard.

The application combines running session management, precise pace calculations and performance analytics in one browser-based platform.



### Running Input Precision

Running input values are initially received as strings.

Before numerical conversion:
- Leading and trailing whitespace is removed.
- Only standard decimal notation using a dot is accepted.
- Exponent notation is rejected.
- Distance accepts a maximum of two decimal places.
- Duration accepts a maximum of one decimal place.
- Trailing zeroes count towards the maximum decimal places.

Decimal strings must be converted directly into scaled `BigInt` values.
No `Number` conversion or `parseFloat` call may occur in this process.

- Distance parsing: split the validated string at the decimal point, convert
  the digit substrings to `BigInt`, and scale to hundredths:
  `distanceHundredths = wholeDistanceDigits * 100n + scaledFractionDigits`.
  A one-digit fraction is padded with one trailing zero. `"10.00"` becomes
  `1000n`; `"0.01"` becomes `1n`.
- Duration parsing: split the validated string at the decimal point, convert
  the digit substrings to `BigInt`, and scale to tenths:
  `durationTenths = wholeDurationDigits * 10n + scaledFractionDigits`.
  `"55"` becomes `550n`; `"5.5"` becomes `55n`.

Examples:
- "10.00" is valid.
- "10.000" is invalid.
- "5.5" minutes is valid.
- "5.55" minutes is invalid.

Values must be finite after conversion.

### Pace Formatting

Session pace is calculated using the total duration in seconds divided by the running distance in kilometres.

The result is rounded to the nearest whole second.
Exact half-second values are rounded upwards.

The minute component may contain more than two digits.
The seconds component always contains exactly two digits.

If a positive calculated pace rounds to zero seconds, display:

<00:01 min/km


### Pace Rounding and Formatting Precision

Calculations must use integer-based arithmetic derived from the validated decimal inputs.

For positive values, rounding uses the following rule:

Round half up to the nearest whole second.

For a pace calculation:

- Store duration in integer tenths of a minute.
- Store distance in integer hundredths of a kilometre.
- Calculate the exact pace as `paceNumerator = durationTenths * 600` and
  `paceDenominator = distanceHundredths`.
- Use `paceInSeconds = paceNumerator / paceDenominator` as an exact integer
  division.
- Round the quotient half up using the remainder:
  `roundedSeconds = quotient + (remainder * 2 >= paceDenominator ? 1 : 0)`.
- The verified example is duration 550 tenths and distance 1000 hundredths:
  `paceNumerator = 550 * 600 = 330000`,
  `paceDenominator = 1000`,
  quotient `330`, remainder `0`, and rounded pace `330` seconds, formatted
  as `05:30 min/km`.
- Exact half-second example: duration `119` tenths and distance `1200`
  hundredths calculate to `71400 / 1200 = 59.5` seconds. The quotient is `59`,
  the remainder is `600`, and `remainder * 2 === paceDenominator`, so the
  result rounds to `60` seconds and formats as `01:00 min/km`.
- Rounding below half a second: duration `549` tenths and distance `1000`
  hundredths calculate to `329.4` seconds. The quotient is `329`, the remainder
  is `400`, and `remainder * 2 < paceDenominator`, so the result rounds to
  `329` seconds and formats as `05:29 min/km`.
- Rounding above half a second: duration `1` tenth and distance `7` hundredths
  calculate to `600 / 7 = 85.714...` seconds. The quotient is `85`, the
  remainder is `5`, and `remainder * 2 > paceDenominator`, so the result
  rounds to `86` seconds and formats as `01:26 min/km`.
- Sub-second example: duration `1` tenth and distance `1000` hundredths
  calculate to `600 / 1000 = 0.6` seconds. The positive result rounds to `1`
  second and formats as `00:01 min/km`, not `<00:01`.
- Below-half-second example: duration `1` tenth and distance `2000` hundredths
  calculate to `600 / 2000 = 0.3` seconds. The quotient is `0`, the remainder
  is `600`, and `remainder * 2 < paceDenominator`, so the result rounds to `0`
  seconds and displays as `<00:01 min/km`.
- Multi-digit minute example: duration `14400` tenths and distance `1`
  hundredth calculate to `8640000 / 1 = 8640000` seconds, formatted as
  `144000:00 min/km`.
- Round the final result once.
- Split the rounded total seconds into minutes and seconds.
- Seconds must always contain exactly two digits.
- Minutes must contain at least two digits.

If the rounded result is zero seconds, display:

<00:01 min/km

This notation means the positive calculated pace rounds to less than one second per kilometre.
All integer calculations must use JavaScript BigInt.
This includes duration, distance, numerators, denominators,
totals, quotients, remainders and rounded seconds.

No Number arithmetic or conversion is permitted during
these calculations or when formatting the final result.

### Overall Average Running Pace

Overall average running pace is calculated using all selected valid running sessions.

Formula:

overallAveragePace =
totalDurationInSeconds / totalDistanceInKm

This is a distance-weighted average, not the arithmetic mean of individual session paces.

If there are no valid running sessions, no average pace is displayed.


### Overall Average Running Pace Scope

By default, overall average running pace includes all valid running sessions stored in the application.

The dashboard average is an all-time statistic.

Individual session paces must not be rounded before aggregation.

The application first adds the total duration and total distance, then calculates and rounds the final average pace.

Totals must be kept as integer tenths of minutes and integer hundredths of kilometres.
The aggregated pace must use the same integer formula:

- `totalDurationTenths = sum of all session duration tenths`
- `totalDistanceHundredths = sum of all session distance hundredths`
- `paceNumerator = totalDurationTenths * 600`
- `paceDenominator = totalDistanceHundredths`
- Apply the same quotient-and-remainder round-half-up rule used for an individual
  session pace.

Integer calculations must not use JavaScript `Number` arithmetic for durations,
distances, numerators, denominators, totals, quotients, or remainders. Derived
integer values must be represented with JavaScript `BigInt` so that values and
sums cannot overflow `Number.MAX_SAFE_INTEGER`. Divide and calculate remainders
with `BigInt` operators. Split the final rounded seconds into minutes and
seconds using `BigInt` division and remainder, then format the resulting
`BigInt` components as decimal strings; do not convert them to `Number`.

If no valid running sessions exist, display:

N/A

Accessible description:

No running sessions available.


### Running Test Requirements

Tests must independently verify:

- Input normalization and parsing.
- Distance validation.
- Duration validation.
- Individual session pace calculation.
- Pace formatting.
- Overall average pace calculation.

Each function must be testable independently from the user interface.


### Running Boundary Test Cases

Distance:
- 0.01 km: valid.
- 0.00 km: invalid.
- 500.00 km: valid.
- 500.01 km: invalid.
- 10.00 km: valid.
- 10.000 km: invalid.

Duration:
- 0.1 minutes: valid.
- 0.0 minutes: invalid.
- 1440.0 minutes: valid.
- 1440.1 minutes: invalid.
- 5.5 minutes: valid.
- 5.55 minutes: invalid.

Pace:
- Exact whole-second result.
- Rounding below half a second.
- Rounding above half a second.
- Exact half-second rounding.
- Carry from seconds into minutes.
- Pace below one second per kilometre.
- Pace requiring more than two minute digits.

Aggregation:
- Two sessions with different distances and paces.
- Overall pace calculated from total duration and distance.
- Individual session rounding must not affect aggregation.
- Empty running dataset returns N/A.

Corrupted and invalid stored data:
- Malformed JSON must not throw or reach pace or aggregate calculations.
- An empty, `null`, array, or primitive root value must not throw and must
  produce no running sessions.
- A stored session missing `distance`, `duration`, or `date` must be ignored.
- A non-string distance or duration must be ignored rather than converted with
  `Number`.
- Invalid precision, a zero or negative value, a value outside its allowed
  range, `NaN`, `Infinity`, an invalid date, or a future date must exclude that
  stored session from every running calculation.

### Aggregated Running Pace

- Sum all validated durationTenths values using BigInt.
- Sum all validated distanceHundredths values using BigInt.
- Calculate the aggregate numerator as totalDurationTenths * 600n.
- Use totalDistanceHundredths as the denominator.
- Apply the same quotient-and-remainder round-half-up rule.
- Round only once, after aggregating all sessions.
- Never calculate the aggregate pace by averaging rounded
  individual session paces.
