
# ADR-004: Focus AthleteHub exclusively on running

## Status
Accepted

## Context
The initial project concept included running and strength training.
To create a more focused and complete application, the scope
was reconsidered.

## Decision
AthleteHub will exclusively focus on running performance.

The application will contain:
- Dashboard
- Running session management
- Running analytics
- Personal records

Strength training functionality will not be implemented.

## Consequences

Positive:
- More development time for running analytics.
- A clearer application purpose.
- More attention to testing and quality.
- A more focused user experience.

Negative:
- The application supports fewer training categories.
- The strength training repository and related logic are
  no longer part of the planned product scope.

## Alternatives considered
1. Keep both running and strength training.
2. Focus exclusively on running.

The second option was selected because it allows a more
specialized running application.
