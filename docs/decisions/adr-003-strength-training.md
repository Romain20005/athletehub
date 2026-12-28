# ADR-003: Strength Training Data and Business Rules

## Status
Accepted

## Context
AthleteHub needs a strength training module where users can manage workout sessions and exercises, track training volume and store their data locally.

The application must validate user input, preserve data integrity and support dashboard analytics.

## Decision
- Every strength session has a unique, non-empty string ID, a valid date and at least one exercise.
- Every exercise has a unique, non-empty string ID.
- Users can add, edit and delete exercises.
- Sets must be integers between 1 and 100.
- Repetitions must be integers between 1 and 1000.
- Weight must be between 0 and 500 kg, with at most two decimal places.
- A weight of 0 represents bodyweight and is excluded from volume calculations.
- Exercise volume is calculated as sets × repetitions × weight.
- Session volume is the sum of its exercise volumes.
- Dashboard strength volume represents the all-time total.
- Deleting a session requires confirmation and removes its nested exercises.
- Strength data is stored in localStorage and validated before calculations.
- Invalid stored sessions are excluded without corrupting other valid sessions.

## Alternatives Considered
- Tracking every individual set separately: rejected for the initial version because it increases implementation complexity.
- Supporting multiple weight units: deferred to a future version.
- Adding undo functionality: rejected because deletion confirmation is sufficient for the initial scope.

## Consequences
The strength training module remains manageable while supporting meaningful workout tracking and analytics.

The application can calculate training volume consistently and protect stored data through validation.

Some advanced workout tracking features are intentionally excluded from the initial version.