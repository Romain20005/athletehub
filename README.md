# AthleteHub

**Running Performance & Training Management Platform**

AthleteHub is a browser-based running performance application designed for recreational and intermediate runners. It allows users to manage their running sessions, calculate running pace and monitor their training statistics.

## Features

- **Dashboard:** Overview of running statistics and recent activities.
- **Running Session Management:** Add, view, edit and delete running sessions.
- **Running Pace Calculation:** Automatically calculate individual running pace.
- **Performance Calculations:** Calculate total running distance and average running pace.
- **Data Persistence:** Store running sessions locally using browser localStorage.
- **Demo Data:** Example running sessions are available on the first visit.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)
- Vite
- Node.js
- localStorage
- Vitest

## Project Structure

```text
athletehub/
├── docs/
│   └── decisions/
├── public/
├── src/
│   ├── assets/
│   ├── data/
│   ├── domain/
│   │   ├── analytics/
│   │   └── running/
│   └── ui/
├── tests/
│   ├── analytics/
│   ├── persistence/
│   └── running/
├── .github/
│   └── skills/
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

### Requirements

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Romain20005/athletehub.git
cd athletehub
```

Install dependencies:

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Run Tests

```bash
npm test -- --run
```

### Production Build

```bash
npm run build
```

## Data Storage

AthleteHub uses browser localStorage to persist running session data.

The application operates entirely in the browser and does not require a backend server or external database.

## Architecture

The application separates its responsibilities into different modules:

- `src/data/`: Data persistence and running session repository.
- `src/domain/`: Business logic and running calculations.
- `src/ui/`: User interface and running session management.
- `tests/`: Automated tests for application functionality.

## Project Scope

AthleteHub focuses exclusively on running performance.

The following features are outside the scope of the current version:

- Strength training management.
- User authentication.
- Cloud synchronization.
- Social networking.
- Live GPS tracking.
- External fitness device integration.

## Visual Identity

AthleteHub follows the **Electric Athlete** visual identity, featuring dark backgrounds, electric violet accents and modern typography.

## Author

Developed as an academic programming project at Erasmushogeschool Brussel.

**GitHub:** [Romain20005/athletehub](https://github.com/Romain20005/athletehub)