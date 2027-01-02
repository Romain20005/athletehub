
# ADR-002: Browser-Only Application Architecture

## Status

Accepted

## Context

AthleteHub is designed as a browser-based running performance application.

The application does not require user authentication, cloud synchronization or server-side processing.

A lightweight architecture was selected to keep the application simple and easy to maintain.

## Decision

AthleteHub will run entirely in the browser.

The application uses:

- HTML5 for page structure.
- CSS3 for styling and responsive layouts.
- Vanilla JavaScript with ES modules for application logic.
- Vite as the development and build tool.
- Browser localStorage for persistent running session data.
- Node.js for automated testing.

No backend server or external database is required.

## Consequences

### Positive consequences

- Simple application architecture.
- No backend infrastructure required.
- Running data can persist between browser sessions.
- Business logic can be tested independently.
- Reduced development complexity.

### Negative consequences

- Data is stored locally in the browser.
- No automatic cloud synchronization.
- Data is not shared between different devices.
- Clearing browser storage can remove application data.

## Alternatives Considered

1. A client-server architecture with a backend API and database.
2. A browser-only architecture using localStorage.

The second option was selected because it satisfies the project requirements while keeping the application lightweight.
