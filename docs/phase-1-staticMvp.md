# Phase 1: Static MVP

## Overview & Phase Goal

Phase 1 delivers a static, client-side MVP for WholesomeCalendar using HTML5, CSS3, and Vanilla JavaScript (ES6+). It uses no frameworks or build tools and establishes the foundation for persistence, recurring schedules, cloud synchronization, and later application phases.

## Phase 1 Functional Scope

### Current-Date Launch

The application opens on the user's current date, detected from the browser's date and time.

### Annual Objectives

Users can create and view objectives for the current year.

### 3-Pillar Day View

The day view contains dedicated sections for:

- **Liturgical** — spiritual readings, observances, and intentions
- **Family** — household schedules and shared responsibilities
- **Finance** — a 24-hour scheduling grid with hourly slots from 00:00 through 23:00

### Browser Storage

Phase 1 persists MVP state in `localStorage` in the browser. IndexedDB persistence is reserved for Phase 2, and cloud sync is reserved for Phase 3.

## Architecture & File Responsibilities

- `index.html` is the application entry point and provides the semantic page structure.
- `styles.css` and `backup.css` provide layout, responsive styling, themes, and backup dialog presentation.
- `script.js` handles date calculations, UI rendering, objective state, and day-view pillar behavior.
- `backup.js` handles localStorage snapshots, restoration, JSON export, and JSON import.
- `README.md` remains the living project guide for setup, capabilities, and roadmap.
- `changeLog.md` records high-level features and fixes as releases are completed.

The application is intentionally zero-build: the browser loads the HTML, CSS, and JavaScript directly.

## Local Setup & Verification

### Windows

Open `index.html` directly in a browser:

```powershell
start index.html
```

Or serve it locally with Python:

```bash
python -m http.server 8000
```

### macOS

Open `index.html` directly:

```bash
open index.html
```

Or serve it locally:

```bash
python3 -m http.server 8000
```

### Linux

Open `index.html` directly:

```bash
xdg-open index.html
```

Or serve it locally:

```bash
python3 -m http.server 8000
```

You can also use Node.js instead of Python on any supported OS:

```bash
npx serve .
```

After starting a local server, open `http://localhost:8000` in a browser.

### Verification Checklist

- Confirm the application launches on the browser user's current date.
- Add an annual objective and confirm it appears in the interface.
- Open the day view and confirm Liturgical, Family, and Finance sections are visible.
- Confirm the Finance view contains all 24 hourly slots from 00:00 to 23:00.
- Add a schedule entry and confirm localStorage preserves the MVP state while the browser remains available.
