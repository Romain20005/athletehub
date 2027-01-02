
---
name: running-session-manager
description: Helps develop, validate, test and maintain running session functionality in AthleteHub.
---

# Running Session Manager

## Purpose

This skill supports the development and maintenance of running session functionality in AthleteHub.

AthleteHub focuses exclusively on running performance.

## Project Structure

- `src/data/`: Running session persistence and repository.
- `src/domain/running/`: Running validation, calculations and pace logic.
- `src/ui/running-page.js`: Running session user interface.
- `tests/running/`: Automated running-related tests.

## Responsibilities

When working with running sessions:

1. Inspect the existing implementation before making changes.
2. Keep business logic separate from UI code.
3. Validate input before saving running sessions.
4. Preserve existing CRUD functionality.
5. Use BigInt for precise pace calculations.
6. Maintain compatibility with localStorage.
7. Add or update automated tests when business logic changes.

## Validation Rules

- Distance: 0.01 to 500.00 km.
- Maximum two decimal places for distance.
- Duration: 0.1 to 1440.0 minutes.
- Maximum one decimal place for duration.
- Dates must be valid ISO 8601 dates.
- Future dates are not allowed.

## Testing

After making changes:

- Run the relevant automated tests.
- Run the complete test suite.
- Run the production build using `npm run build`.
- Investigate and fix failures before considering the task complete.

## Constraints

- Use Vanilla JavaScript and ES modules.
- Do not introduce unnecessary dependencies.
- Do not add strength training functionality.
- Preserve the Electric Athlete visual identity.
- Avoid modifying unrelated modules.