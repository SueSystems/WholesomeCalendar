Phase 1: Static MVP (phase-1-staticMvp)

1. Stage Overview & Scope
The primary goal of Phase 1 is to establish the core user interface, layout architecture, and client-side state management of WholesomeCalendar without relying on external frameworks, databases, or backend services.
This stage validates the three-pillar daily workflow alongside annual goal-setting in a fast, zero-dependency environment.

In-Scope Features
Current Date Initialization: On load, the JavaScript engine queries the client's Date object to render the exact current day, month, and year.
Annual Objectives Module: Users can input, display, and manage overarching goals for the active year.
Segmented Day View: A unified daily dashboard divided into three distinct domains:
	Liturgical Section: Dedicated space for daily observances, liturgical seasons, and spiritual intentions.
	Family Section: Dedicated space for household coordination, family activities, and shared responsibilities.
	Finance Section (24-Hour Time-Blocking): An hourly grid spanning 00:00 to 23:00 (24 distinct 1-hour slots) allowing users to schedule financial actions, payment windows, and administrative tasks down to the hour.
Backup of local storage

Out-of-Scope (Deferred to Future Phases)
	Cross-device cloud synchronization.
	User authentication.
	Automated external liturgical API fetching (manual entry in Phase 1).

2. Technical Architecture
Tech Stack
HTML5: Semantic structure (<header>, <main>, <section>, <article>) for accessibility and clean DOM hierarchy.
CSS3: CSS Grid and Flexbox for responsive multi-column day layouts and the 24-hour financial timeline. Custom properties (--var) used for theming.
JavaScript (ES6+): Modular vanilla JS handling date calculations, DOM manipulation, event listeners, and in-memory state updates.

wholesome-calendar/
├── index.html      
├── styles.css
│   
├── script.js
│
├── docs/
│   └── phase-1-staticMvp.md
├── CHANGELOG.md
└── README.md

Key Architectural Decisions
24-Hour Finance Grid Generation: Rather than hardcoding 24 HTML blocks, dayView.js programmatically generates the 00:00 through 23:00 time slots on initialization to keep index.html clean and maintainable.
Zero Build Step: Pure client-side execution ensures any developer or user on Windows, macOS, or Linux can run the MVP immediately.


3. Setup & Verification Checklist
When setting up or testing Phase 1 on any OS (Windows, macOS, Linux):

. Verify that opening index.html displays today's accurate date in the header.
. Test adding a new Annual Objective and confirm it renders immediately.
. Verify all 24 hourly slots (00:00 - 23:00) appear in the Finance column and accept schedule entries.
. Verify the backup is effective
