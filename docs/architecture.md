# AthleteHub Architecture

## 1. Purpose

AthleteHub is a browser-based single-page application built with HTML5, CSS3, Vanilla JavaScript ES modules, Vite, localStorage and Node.js tests.

The application focuses exclusively on running performance and training management.

The architecture separates presentation, business logic and data persistence.

## 2. Project Structure

```text
athletehub/
├── .github/
│   └── skills/
│       └── running-session-manager/
│           └── SKILL.md
├── docs/
│   ├── decisions/
│   ├── specification.md
│   └── architecture.md
├── public/
├── src/
│   ├── main.js
│   ├── style.css
│   ├── assets/
│   ├── ui/
│   │   └── running-page.js
│   ├── domain/
│   │   ├── running/
│   │   │   ├── running-validation.js
│   │   │   ├── running-calculations.js
│   │   │   └── running-pace.js
│   │   └── analytics/
│   │       └── dashboard-statistics.js
│   └── data/
│       ├── storage.js
│       ├── running-repository.js
│       └── seed-data.js
├── tests/
│   ├── running/
│   ├── analytics/
│   └── persistence/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── AGENTS.md
```

## 3. Module Responsibilities

### 3.1 Application Entry Point

#### `src/main.js`

- Imports the application stylesheet.
- Initializes seed data.
- Loads running sessions.
- Calculates dashboard statistics.
- Renders dashboard information.
- Coordinates navigation between the dashboard and running page.

### 3.2 UI Layer

#### `src/ui/running-page.js`

- Renders the running session management interface.
- Provides a form to add running sessions.
- Displays running sessions sorted by date.
- Supports editing and deleting existing sessions.
- Calculates and displays individual session pace.
- Displays validation feedback to the user.
- Supports cancelling an editing operation.
- Communicates with the running repository.
- Uses DOM APIs and textContent to display user-provided content safely.

#### `src/style.css`

- Defines the Electric Athlete visual identity.
- Provides responsive styling.
- Styles dashboard components, forms and running session cards.

### 3.3 Running Domain Modules

#### `src/domain/running/running-validation.js`

- Validates running session input.
- Validates ISO 8601 date strings.
- Prevents future running session dates.
- Validates distance between 0.01 and 500.00 km.
- Allows a maximum of two decimal places for distance.
- Validates duration between 0.1 and 1440.0 minutes.
- Allows a maximum of one decimal place for duration.
- Converts valid distance values into integer hundredths.
- Converts valid duration values into integer tenths.
- Uses BigInt to preserve numerical precision.
- Returns structured validation errors for invalid input.

#### `src/domain/running/running-pace.js`

- Calculates running pace in seconds per kilometre.
- Uses BigInt integer arithmetic for precision.
- Implements round-half-up rounding.
- Formats pace in MM:SS min/km notation.
- Calculates individual running session pace.
- Calculates distance-weighted average running pace.
- Validates positive duration and distance values.
- Handles positive pace values that round to zero seconds.

#### `src/domain/running/running-calculations.js`

- Calculates total running distance.
- Calculates weekly running distance.
- Uses Monday as the first day of the week.
- Uses Sunday as the last day of the week.
- Validates the supplied reference date.
- Uses BigInt for precise distance aggregation.
- Keeps calculation logic independent of the DOM.

### 3.4 Analytics Module

#### `src/domain/analytics/dashboard-statistics.js`

- Calculates dashboard statistics from running sessions.
- Determines the total number of running sessions.
- Calculates total running distance.
- Calculates total running duration.
- Retrieves the most recent running sessions.
- Supports a configurable limit for recent activities.
- Uses BigInt for distance and duration aggregation.
- Validates the input array and recent session limit.

The current dashboard displays the running session count, total distance and recent activities.

### 3.5 Persistence Layer

#### `src/data/storage.js`

- Handles localStorage access.
- Provides functions to save, load and remove data.
- Serializes BigInt values into JSON-compatible objects.
- Restores BigInt values when loading stored data.
- Returns fallback values when data is missing or JSON is invalid.
- Validates storage keys before performing operations.

#### `src/data/running-repository.js`

- Provides running session CRUD operations.
- Validates incoming running session data when adding or updating sessions.
- Retrieves stored running sessions.
- Updates existing running sessions by ID.
- Deletes running sessions by ID.
- Persists running data through the storage module.

#### `src/data/seed-data.js`

- Provides three example running sessions.
- Generates demo session dates relative to the current date.
- Initializes demo data only once.
- Preserves existing user sessions.
- Uses the running repository to validate and add demo sessions.
- Stores an initialization flag to prevent duplicate seeding.

## 4. Architecture Principles

### Separation of Responsibilities

The application separates responsibilities into three main layers:

- UI layer: handles user interaction and rendering.
- Domain layer: handles validation and business calculations.
- Data layer: handles persistence and running session CRUD operations.

The UI must not directly access localStorage.

Business logic must not depend on DOM elements.

Running calculations must be testable independently of the user interface.

### Data Flow

```text
User interaction
       |
       v
Running UI
       |
       v
Running Repository
       |
       v
Validation and Business Logic
       |
       v
Storage / localStorage
       |
       v
Dashboard Statistics
       |
       v
Dashboard UI
```

## 5. Data Persistence

AthleteHub uses browser localStorage to preserve running session data between browser sessions.

Incoming running sessions are validated before they are added or updated.

The storage module handles JSON serialization and BigInt restoration.

The application initializes example data only when appropriate and must not overwrite existing user sessions.

## 6. Business Logic and Precision

Running calculations use integer-based arithmetic.

Distance is represented internally as integer hundredths of kilometres.

Duration is represented internally as integer tenths of minutes.

JavaScript BigInt is used for pace calculations, aggregation, rounding and formatting.

The application uses round-half-up for positive pace values.

Individual running session paces must not be rounded before calculating overall average pace.

## 7. Testing Strategy

Business logic and data operations are tested independently using Node.js tests.

The test suite includes tests for:

- Running input validation.
- Distance and duration boundaries.
- Individual running pace.
- Pace formatting.
- Overall average running pace.
- Weekly running distance.
- Dashboard statistics.
- Running session CRUD operations.
- localStorage persistence.
- Seed data initialization.

Tests are executed using:

```bash
npm test -- --run
```

## 8. Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript ES modules
- Vite
- Browser localStorage
- Node.js
- Vitest
- Git and GitHub

## 9. Scope

AthleteHub focuses exclusively on running.

Strength training management, gym workout tracking, personal records management, interactive performance charts and cloud synchronization are outside the current project scope