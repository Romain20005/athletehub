
# AGENTS.md

## Project Overview

AthleteHub is a browser-based running performance application.
It focuses exclusively on running session management and performance calculations.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES modules)
- Vite
- localStorage
- Node.js tests

## Architecture Guidelines

- Keep business logic separate from presentation code.
- Place running calculations in `src/domain/running/`.
- Place persistence logic in `src/data/`.
- Place user interface logic in `src/ui/`.
- Keep modules focused on a single responsibility.
- Avoid unnecessary dependencies.

## Coding Guidelines

- Use ES modules.
- Prefer clear and descriptive function names.
- Validate user input before saving.
- Use BigInt for precise running pace calculations.
- Avoid modifying unrelated functionality.
- Keep the existing Electric Athlete visual identity.

## Testing

- Add or update tests when business logic changes.
- Run the automated test suite before completing changes.
- Run the production build to verify the application.

## Scope

AthleteHub focuses exclusively on running.
Do not introduce strength training or unrelated features.