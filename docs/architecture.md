# AthleteHub Architecture

## Purpose

AthleteHub is a browser-only single-page application built with HTML, CSS,
Vanilla JavaScript ES modules, Vite, Chart.js, localStorage and Node.js tests.
The architecture separates presentation, business rules and persistence while
remaining small enough for a student project.

## Recommended folder structure

```text
athletehub/
├── index.html
├── package.json
├── vite.config.js
├── AGENTS.md
├── .github/
│   └── skills/
│       └── athletehub-development/
│           └── SKILL.md
├── src/
│   ├── main.js
│   ├── app.js
│   ├── styles/
│   │   ├── main.css
│   │   ├── dashboard.css
│   │   ├── running.css
│   │   └── strength.css
│   ├── ui/
│   │   ├── navigation-ui.js
│   │   ├── dashboard-ui.js
│   │   ├── running-ui.js
│   │   ├── strength-ui.js
│   │   ├── records-ui.js
│   │   └── form-errors.js
│   ├── domain/
│   │   ├── running/
│   │   │   ├── running-validation.js
│   │   │   ├── running-calculations.js
│   │   │   └── running-pace.js
│   │   ├── strength/
│   │   │   ├── strength-validation.js
│   │   │   └── strength-calculations.js
│   │   ├── records/
│   │   │   └── records-validation.js
│   │   ├── analytics/
│   │   │   ├── dashboard-calculations.js
│   │   │   ├── weekly-calculations.js
│   │   │   └── recent-activities.js
│   │   └── dates/
│   │       └── date-validation.js
│   ├── data/
│   │   ├── storage.js
│   │   ├── running-repository.js
│   │   ├── strength-repository.js
│   │   ├── records-repository.js
│   │   └── seed-data.js
│   ├── charts/
│   │   ├── chart-manager.js
│   │   └── chart-config.js
│   └── utils/
│       ├── decimal.js
│       ├── bigint.js
│       └── ids.js
├── tests/
│   ├── running/
│   ├── strength/
│   ├── analytics/
│   ├── persistence/
│   └── dates/
├── docs/
│   ├── specification.md
│   ├── architecture.md
│   ├── worklog.md
│   └── decisions/
└── README.md
```

## Required project documentation

### AGENTS.md

`AGENTS.md` describes repository-specific working instructions for coding
agents and students using agent assistance. It should include project
technology constraints, validation requirements, testing commands and the rule
that application behavior must follow the specification.

### Agent skill

The `.github/skills/athletehub-development/SKILL.md` file provides a concise,
project-specific skill for implementing or updating AthleteHub. It should
direct agents to the specification, architecture, existing ADRs and test
requirements before changing code.

### Worklog

`docs/worklog.md` is maintained by the student. It records work-package goals,
completed tasks, test results, decisions and remaining issues. It should not
be generated as an implementation replacement or used to change requirements.

## Module responsibilities

### Entry and application modules

#### `src/main.js`

- Imports the application stylesheet and `src/app.js`.
- Starts the application once.
- Contains no business logic or persistence access.

#### `src/app.js`

- Acts as the composition root.
- Initializes storage, seed data and repositories.
- Creates UI modules and registers application navigation.
- Tracks the active application section.
- Coordinates refreshes after running, strength or personal-record mutations.
- Does not implement calculations or directly manipulate localStorage.

### UI modules

#### `src/ui/navigation-ui.js`

- Controls page or section navigation.
- Updates active navigation and headings.
- Calls application-level view changes.

#### `src/ui/dashboard-ui.js`

- Renders dashboard cards, recent activities and empty states.
- Consumes calculated data and chart data from domain modules.
- Delegates chart lifecycle operations to `chart-manager.js`.

#### `src/ui/running-ui.js`

- Renders running forms and session lists.
- Converts form input into strings.
- Calls running validation and running repositories.
- Shows field-specific validation errors with `textContent`.
- Requests an application refresh after successful mutations.

#### `src/ui/strength-ui.js`

- Renders strength sessions and nested exercise editors.
- Handles adding, editing and deleting exercises.
- Requires confirmation before deleting a strength session.
- Calls strength validation and the strength repository.
- Does not calculate volume or access localStorage directly.

#### `src/ui/records-ui.js`

- Renders personal-record forms and records.
- Calls personal-record validation and persistence operations.
- Keeps record-specific display behavior out of domain modules.

#### `src/ui/form-errors.js`

- Provides shared field-error rendering and clearing behavior.
- Keeps validation feedback consistent across forms.

### Running domain modules

#### `src/domain/running/running-validation.js`

- Validates decimal input strings, ranges, precision and dates.
- Converts valid distance and duration strings to scaled values.
- Rejects invalid submissions before persistence.

#### `src/domain/running/running-pace.js`

- Stores duration as integer tenths of a minute.
- Stores distance as integer hundredths of a kilometre.
- Uses JavaScript `BigInt` for pace numerators, denominators, totals,
  quotients, remainders and formatting.
- Implements round-half-up with quotient and remainder.
- Formats session and aggregate pace with variable-width minutes and
  two-digit seconds.

#### `src/domain/running/running-calculations.js`

- Calculates total running distance.
- Calculates weekly running distance.
- Provides pure functions independent of the DOM.

### Strength domain modules

#### `src/domain/strength/strength-validation.js`

- Validates complete strength sessions and every nested exercise.
- Enforces non-empty string IDs, unique IDs, dates, sets, repetitions and
  weight rules.
- Rejects duplicate session IDs and duplicate exercise IDs.

#### `src/domain/strength/strength-calculations.js`

- Parses weight directly into integer hundredths of a kilogram.
- Uses exact integer or `BigInt` arithmetic for exercise, session and
  all-time volume.
- Excludes weight-zero bodyweight exercises.
- Formats final volume to exactly two decimal places.

### Analytics domain modules

#### `src/domain/analytics/dashboard-calculations.js`

- Combines validated running and strength records into dashboard values.
- Calculates all-time strength volume.
- Calculates running totals and average pace.
- Does not read localStorage or manipulate DOM elements.

#### `src/domain/analytics/weekly-calculations.js`

- Implements Monday-to-Sunday calendar weeks.
- Counts both running and strength sessions.
- Calculates weekly running distance.

#### `src/domain/analytics/recent-activities.js`

- Combines valid running and strength sessions.
- Sorts them newest first.
- Does not depend on UI components.

### Date and utility modules

#### `src/domain/dates/date-validation.js`

- Validates exact ISO 8601 calendar dates and future-date rules.
- Provides shared date parsing or comparison behavior for running and strength.

#### `src/utils/decimal.js`

- Parses validated decimal strings without lossy intermediate `Number`
  arithmetic where the specification requires exact values.
- Provides precision helpers.

#### `src/utils/bigint.js`

- Contains shared `BigInt` formatting and quotient/remainder helpers.
- Keeps implementation details out of individual UI modules.

#### `src/utils/ids.js`

- Creates unique IDs for new sessions and exercises.
- Does not own duplicate-ID validation or persistence.

### Persistence modules

#### `src/data/storage.js`

`storage.js` is the only module that directly accesses `localStorage`.

It should:

- Read and write named storage keys.
- Catch JSON parsing and storage exceptions.
- Return an explicit missing, empty or corrupted result.
- Never silently interpret corrupted data as an empty first-time state.
- Centralize storage key names and initialization metadata.

The following separate keys are recommended:

- `athletehub.initialized`
- `athletehub.running`
- `athletehub.strength`
- `athletehub.records`

Separate keys allow partial recovery and keep each repository focused.

#### `src/data/running-repository.js`

- Calls `storage.js`.
- Revalidates every stored running session.
- Converts validated values to the running-domain scaled representations.
- Excludes invalid running records.
- Persists only valid running mutations.

#### `src/data/strength-repository.js`

- Calls `storage.js`.
- Revalidates complete strength sessions and nested exercises.
- Discards an entire session if any exercise or identifier is invalid.
- Preserves other valid sessions during partial recovery.
- Persists valid session and exercise mutations.

#### `src/data/records-repository.js`

- Calls `storage.js`.
- Loads and persists personal records.
- Validates stored records before returning them.

#### `src/data/seed-data.js`

- Supplies example running and strength data.
- Runs only during genuine first-time initialization.
- Does not seed after corrupted or partially corrupted storage is detected.

## UI, domain and persistence separation

The application uses a one-way data flow:

```text
UI -> validation -> repository -> storage
                  |
                  +-> domain calculation -> UI/dashboard
```

Responsibilities are separated as follows:

- UI modules read form values, handle events and render results.
- Domain modules enforce business rules and perform pure calculations.
- Repositories validate stored and incoming data.
- `storage.js` is the only localStorage access layer.
- Domain modules never inspect DOM elements or call `localStorage`.
- UI modules never implement pace, volume or weekly calculations.

## Dashboard data flow

1. `app.js` loads validated running, strength and record collections.
2. The running and strength repositories exclude invalid records.
3. `dashboard-calculations.js` obtains valid domain data.
4. Running modules calculate totals and distance-weighted average pace.
5. Strength modules calculate all-time volume.
6. `weekly-calculations.js` counts both session types for the same Monday-to-
   Sunday period.
7. `recent-activities.js` combines both session types and sorts newest first.
8. `dashboard-ui.js` renders cards and empty states.
9. `chart-manager.js` receives prepared chart datasets and updates Chart.js
   visualizations.

## localStorage architecture

`storage.js` returns structured storage status rather than conflating missing
and corrupt data.

For each key, initialization distinguishes:

- `missing`: no stored value exists.
- `valid`: stored JSON exists and passes the repository schema.
- `corrupt`: JSON cannot be parsed or a stored collection fails validation.
- `storage-error`: browser storage access fails.

Repositories report corrupted entries separately from valid entries so the
application can recover safely.

### Seed-data initialization

Example data is created only when the application is genuinely opened for the
first time.

A dedicated `athletehub.initialized` marker is set only after first-time
initialization is complete. Seed data is considered:

1. When the initialized marker is absent.
2. When every training and records key is also absent.
3. Not when any existing application key is present but corrupt.
4. Not when the initialized marker already exists.

This prevents corrupted storage from being mistaken for missing data. If an
application key is corrupt or malformed, initialization recovers valid
records and leaves the corrupted key excluded from calculations. It does not
automatically seed example data merely because valid training data is empty.

Storage access failures must produce a clear empty-state or storage warning;
they must not silently recreate seed data.

## Strength integer-scaled calculations

Running pace remains `BigInt`-based as specified.

Strength weight values should use integer-scaled calculations to avoid
floating-point errors:

- Parse a validated weight decimal string directly into weight hundredths.
- Store an internal weight of `125.50 kg` as `12550n` hundredths.
- Calculate exercise volume as:

```text
exerciseVolumeHundredths =
sets * repetitions * weightHundredths
```

- Sum session and dashboard volumes using the same integer scale.
- Exclude weight-zero exercises.
- Divide or format from the scaled integer result to exactly two decimal
  places; do not use floating-point multiplication for volume calculation.

This approach keeps weight precision exact, avoids JavaScript `Number`
rounding surprises and makes volume tests independent of UI rendering.

## Testing strategy

Business rules must be tested independently of the DOM using Node.js tests.

The test suite should cover:

- Running decimal normalization and boundaries.
- Running individual and aggregate `BigInt` pace calculations.
- Round-half-up, sub-second and minute-carry formatting.
- Strength ID, date, sets, repetitions and weight validation.
- Weight decimal parsing and integer-scaled volume.
- Bodyweight exclusion.
- Exercise and session volume aggregation.
- All-time dashboard strength volume.
- Weekly running distance and combined training frequency.
- Recent activities sorting.
- CRUD behavior through repositories with storage injected or mocked.
- Persisted-data reload behavior.
- Malformed JSON.
- Invalid and duplicate IDs.
- Discarding an invalid strength session while preserving valid sessions.
- Empty datasets and corrupt-data behavior.

A pure domain function must not require a browser, DOM element or
`localStorage` object to execute.

## Chart.js integration

Chart.js should be imported from `src/charts/chart-manager.js`.

- `chart-config.js` defines chart labels, dataset names and visual options.
- `chart-manager.js` creates, updates and destroys Chart.js instances.
- Domain modules prepare validated chart datasets.
- UI modules provide canvas elements and pass prepared values to the chart
  manager.
- Charts must have empty states when no relevant sessions exist.
- Chart instances must be destroyed or reused before updates to prevent
  duplicate canvas registrations.

Chart.js configuration must respect the Electric Athlete visual identity
without affecting business-rule calculations.

## Application initialization

Startup follows this sequence:

1. `src/main.js` loads styles and starts `src/app.js`.
2. `app.js` initializes `storage.js`.
3. Storage status is inspected for first-run and corruption conditions.
4. Example data is seeded only under the first-run conditions described
   above.
5. Running, strength and personal-record repositories load and validate data.
6. Invalid records are excluded using the repository-specific recovery rules.
7. Navigation and feature UI modules are initialized.
8. Dashboard domain calculations are run on valid data.
9. Dashboard cards, recent activities and charts are rendered.
10. Mutation handlers refresh the relevant repository and dashboard state.

This architecture keeps data access centralized, business rules independent of
presentation and all analytics based on validated records. No application source
files or existing specification and ADR requirements are modified by this
architecture document.
