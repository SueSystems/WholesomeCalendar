# WholesomeCalendar

WholesomeCalendar
An evolving, holistic calendar and daily planning application designed to align annual objectives with daily liturgical, family, and financial rhythms.

🌟 Current Capabilities (Phase 1: Static MVP)The application currently runs as a lightweight, zero-dependency static web app built with HTML5, CSS3, and Vanilla JavaScript.
Dynamic Launch: Automatically detects and launches on the current system date.
Annual Objectives: Dedicated interface to create, view, and manage high-level goals and objectives for the current year.
Holistic Day View: Segmented daily workspace featuring three core pillars:
	Liturgical: Track daily readings, feast days, prayer times, and spiritual reflections.
	Family: Coordinate household schedules, shared meals, events, and family priorities.
	Finance (24-Hour Grid): A dedicated 24-hour scheduling timeline (00:00 – 23:00) with hourly slots to time-block financial tasks, bill payments, expense logging, and budget reviews.

💻 Installation & Local Setup
Because Phase 1 is built purely with static web technologies, no build tools, compilers, or package managers are required to run it.
1. Clone the Repository
Open your terminal or command prompt and run:
git clone https://github.com/SueSystems/WholesomeCalendar.git 
cd wholesome-calendar
	Open your terminal or command prompt and run:
	git clone https://github.com/SueSystems/WholesomeCalendar.git 
	cd wholesome-calendar

2. Launch the Application
Windows
Option A (File Explorer): Open the project folder in File Explorer and double-click index.html to open it in your default browser.

Option B (Command Prompt / PowerShell):
	start index.html
	
Option C (Local Server via Python):
	python -m http.server 8000

# Navigate to http://localhost:8000 in your browser

macOS
Option A (Finder): Open the project folder in Finder and double-click index.html.

Option B (Terminal):
	open index.html
Option C (Local Server via Python):
	python3 -m http.server 8000
	
# Navigate to http://localhost:8000 in your browser

Linux
Option A (Terminal):xdg-open index.html

Option B (Local Server via Python):
	python3 -m http.server 8000
	
# Navigate to http://localhost:8000 in your browser



🗺️ Roadmap & Architecture Phases
This repository follows a phased evolution model. Each stage introduces new capabilities while maintaining a clean, documented progression.

Phase			Status				Document 						Focus
Phase 1			🟢 Current			Phase 1: Static MVP				Core UI, current-date initialization, annual objectives, and 3-pillar day view 
																	(Liturgical, Family, 24h Finance), LocalStorage.
																	
Phase 2			🟡 Planned			/docs/phase-2-persistence.md 
									(Upcoming)						IndexedDB persistence, recurring events, and data export/import.
									
Phase 3			⚪ Planned			/docs/phase-3-backend.md 
									(Upcoming)						Cloud sync, multi-device support, and external liturgical/calendar API 	
																	integrations.
																	

📜 Version History
See CHANGELOG.md for a detailed history of features, architectural changes, and fixes across releases.
