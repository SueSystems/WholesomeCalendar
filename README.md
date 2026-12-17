# WholesomeCalendar

<!-- Place project banner image at ./assets/readme/banner.png -->
<p align="center">
  <img src="./assets/readme/banner.png" alt="Project banner – Consolidate Calendar for Wholesome Life">
  <br>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <br>
  <img src="https://skillicons.dev/icons?i=html,css,js,git,github,vscode" alt="Tech Icons">
  <br>
  <a href="https://github.com/SueSystems/WholesomeCalendar/stargazers"><img src="https://img.shields.io/github/stars/SueSystems/WholesomeCalendar" alt="GitHub stars"></a>
  <a href="https://github.com/SueSystems/WholesomeCalendar/commits"><img src="https://img.shields.io/github/last-commit/SueSystems/WholesomeCalendar" alt="Last commit"></a>
  <a href="https://github.com/SueSystems/WholesomeCalendar/blob/main/LICENSE"><img src="https://img.shields.io/github/license/SueSystems/WholesomeCalendar" alt="License"></a>
  <a href="https://github.com/SueSystems/WholesomeCalendar/actions/workflows/deploy-pages.yml"><img src="https://github.com/SueSystems/WholesomeCalendar/actions/workflows/deploy-pages.yml/badge.svg" alt="GitHub Pages deploy status"></a>
</p>

Consolidate Calendar and Planner for a wholesome life

## 📋 Table of Contents

- [Objective](#objective)
- [Technologies Used](#technologies-used)
  - [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Live Site](#live-site)
  - [Download the Project](#download-the-project)
  - [Launching the Application](#launching-the-application)
  - [Requirements](#requirements)
- [Contributing](#contributing)
- [Rate This Project](#rate-this-project)
- [Roadmap & Architecture Phases](#roadmap--architecture-phases)
- [Version History](#version-history)
- [License](#license)
- [Author](#author)
- [Acknowledgements](#acknowledgements)

<a id="objective"></a>
## 🎯 Objective

I am building WholesomeCalendar because existing calendar apps often solve only one part of daily life, while my routines need the calendar and planner to work together. The goal is to create one friendly, flexible place that helps me organize my time, see my progress, and focus on what matters most.

The application will support:

- Consolidating inputs through APIs, webcam capture, documents (Word, PDF, CSV/Excel), photos, videos, audio, and manual typing
- Keeping both the Calendar and Planner in one place
- Personal and shared use for family and teams, with duties assignable to others and management by me or a Personal Assistant while keeping family activities private
- Capturing a wholesome life through Liturgy, Family, and Finance
- Importing and exporting schedules
- Progressive development across Web and Mobile

### What I found in research

- [ ] Convenience is key in daily operations
- [ ] Not all calendars have a progress bar to track progress as activities are achieved
- [ ] Calendars generally lack built-in planners
- [ ] Calendars focus mostly on online scheduling rather than active planning
- [ ] Calendar pricing is often premium/subscription-based rather than usage-based
- [ ] Calendar apps don't always let users personalize features as their needs evolve

<a id="technologies-used"></a>
## 🛠️ Technologies Used

| Technology | Purpose | Icon |
| --- | --- | --- |
| HTML5 | Page structure and content | <img src="https://skillicons.dev/icons?i=html" width="30" alt="HTML5"> |
| CSS3 | Styling, layout (Flexbox/Grid), and responsive design | <img src="https://skillicons.dev/icons?i=css" width="30" alt="CSS3"> |
| Vanilla JavaScript (ES6+) | Interactivity and logic, with no frameworks | <img src="https://skillicons.dev/icons?i=js" width="30" alt="JavaScript"> |
| AI Assistance | GitHub Codespaces, Gemini, and Cursor | <img src="https://skillicons.dev/icons?i=github,gemini,cursor" width="30" alt="AI assistance"> |
| Git & GitHub | Version control and hosting | <img src="https://skillicons.dev/icons?i=git,github" width="30" alt="Git and GitHub"> |
| GitHub Pages | Live deployment | <img src="https://skillicons.dev/icons?i=github" width="30" alt="GitHub Pages"> |

“Vanilla” means plain JavaScript without libraries or frameworks such as React or Vue.

<a id="project-structure"></a>
### 📁 Project Structure

WholesomeCalendar uses a **single repository with an evolving application** approach.

```text
WholesomeCalendar/
├── index.html                  # Main entry point
├── styles.css                  # Core application styles
├── backup.css                  # Backup dialog and recovery styles
├── script.js                   # Application logic and UI behavior
├── backup.js                   # localStorage backup and restore behavior
├── assets/
│   └── readme/
│       └── banner.png          # README banner image
├── docs/
│   └── phase-1-staticMvp.md    # Phase 1 scope and architecture
├── changeLog.md                # Version history
├── README.md                   # Living project guide
└── Other HTML pages            # Objectives, Consolidate, Day, Planner, and Dashboard views
```

- **Root `README.md` (The Living Document):** Keep it updated with what the application currently does, how to install and run it on Windows, Linux, and macOS, and a roadmap linking to phase documents.
- **`/docs` Folder (Phase-Specific Files):** [`phase-1-staticMvp.md`](./docs/phase-1-staticMvp.md) details the scope, architecture, and setup changes for Phase 1.
- **`changeLog.md` (Version History):** Track high-level features and fixes released at the end of each phase.

#### Phase 1 Scope

1. The static MVP is built with HTML5, CSS3, and Vanilla JavaScript. It launches on the current date and enables creating and viewing annual objectives.
2. The day view includes separate sections for **Liturgical**, **Family**, and **Finance**. **Finance** is structured across 24 hours with hourly scheduling slots from 00:00 to 23:00.
3. Local setup is supported across **Windows**, **macOS**, and **Linux**.

<a id="getting-started"></a>
## 🚀 Getting Started

<a id="live-site"></a>
### 🌐 Live Site

Visit the deployed application here:

<p>
  <a href="https://suesystems.github.io/WholesomeCalendar/">
    <img src="https://img.shields.io/badge/Visit%20Live%20Site-2563EB?style=for-the-badge&logo=github&logoColor=white" alt="Visit Live Site">
  </a>
</p>

**[Open WholesomeCalendar](https://suesystems.github.io/WholesomeCalendar/)**

<a id="download-the-project"></a>
### 📥 Download the Project

#### Option A: Download ZIP

1. Open the [WholesomeCalendar GitHub repository](https://github.com/SueSystems/WholesomeCalendar).
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP folder to a location on your computer.
5. Open the extracted folder and continue with the launch instructions below.

#### Option B: Clone with Git

Clone with HTTPS:

```bash
git clone https://github.com/SueSystems/WholesomeCalendar.git
```

Clone with SSH:

```bash
git clone git@github.com:SueSystems/WholesomeCalendar.git
```

Clone with GitHub CLI:

```bash
gh repo clone SueSystems/WholesomeCalendar
```

<a id="launching-the-application"></a>
### 💻 Launching the Application

#### 🪟 Windows

The easiest option is to open the project folder and double-click `index.html`.

To launch it from Command Prompt:

```bash
cd WholesomeCalendar
start index.html
```

To use a local server instead, install the VS Code **Live Server** extension and select **Open with Live Server**. Alternatively, use Node.js:

```bash
npx serve .
```

#### 🍎 macOS

```bash
cd WholesomeCalendar
open index.html
# or run a local server:
python3 -m http.server 8000
```

Visit `http://localhost:8000` after starting the local server.

#### 🐧 Linux

```bash
cd WholesomeCalendar
xdg-open index.html
# or run a local server:
python3 -m http.server 8000
```

Visit `http://localhost:8000` after starting the local server.

#### ☁️ GitHub Codespaces

1. Open the [WholesomeCalendar repository](https://github.com/SueSystems/WholesomeCalendar).
2. Click the green **Code** button.
3. Open the **Codespaces** tab and create a codespace.
4. In the Codespaces terminal, start a local server:

```bash
python3 -m http.server 8000
```

5. When VS Code shows the forwarded port notification, open port `8000`, or use the **Ports** panel to open `localhost:8000` in the forwarded browser tab.

<a id="requirements"></a>
### ✅ Requirements

- A modern browser such as Chrome, Edge, Firefox, or Safari
- Git is optional unless you plan to clone the repository
- Node.js is optional and only needed for commands such as `npx serve .`
- Python is optional and can be used to run a lightweight local server
- No build step is needed

<a id="contributing"></a>
## 🤝 Contributing

Contributions are welcome. Please fork the repository, create a focused branch, make your changes, and open a Pull Request for review.

- Use one feature or fix per Pull Request.
- Follow the branch names, commit format, and code rules in [CONTRIBUTING.md](./CONTRIBUTING.md).
- Report bugs or request features through [GitHub Issues](https://github.com/SueSystems/WholesomeCalendar/issues).
- Be respectful and inclusive, as described in [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

<a id="roadmap--architecture-phases"></a>
## 🗺️ Roadmap & Architecture Phases

This repository follows a phased evolution model. Each stage introduces new capabilities while keeping a clear, documented progression.

| Phase | Status | Document | Focus |
| --- | --- | --- | --- |
| Phase 1 | 🟢 Current | [Phase 1: Static MVP](./docs/phase-1-staticMvp.md) | Core UI, current-date initialization, annual objectives, and 3-pillar day view (Liturgical, Family, 24h Finance), localStorage |
| Phase 2 | 🟡 Planned | /docs/phase-2-persistence.md (Upcoming) | IndexedDB persistence, recurring events, and data export/import |
| Phase 3 | ⚪ Planned | /docs/phase-3-backend.md (Upcoming) | Cloud sync, multi-device support, and external liturgical/calendar API integrations |

<a id="version-history"></a>
## 📜 Version History

See [`changeLog.md`](./changeLog.md) for a detailed history of features, architectural changes, and fixes across releases.

<a id="rate-this-project"></a>
## ⭐ Rate This Project

If WholesomeCalendar has been useful to you, please rate the app and share your feedback. Your ideas help us improve the experience for everyone.

<p>
  <a href="https://github.com/SueSystems/WholesomeCalendar/stargazers">
    <img src="https://img.shields.io/github/stars/SueSystems/WholesomeCalendar?style=for-the-badge" alt="Star this repository">
  </a>
</p>

**Star this repo** by selecting the star button above or visiting the [GitHub stargazers page](https://github.com/SueSystems/WholesomeCalendar/stargazers).

| Rating | Stars | Label |
| ---: | :---: | --- |
| 1 | ⭐ | Needs work |
| 2 | ⭐⭐ | Fair |
| 3 | ⭐⭐⭐ | Good |
| 4 | ⭐⭐⭐⭐ | Very good |
| 5 | ⭐⭐⭐⭐⭐ | Excellent |

Share your rating in one of these places:

- [GitHub Discussions — Ratings & Feedback](https://github.com/SueSystems/WholesomeCalendar/discussions/categories/ratings-feedback)
- [Submit Feedback Form](https://example.com/feedback-form) *(replace with a Google Form or Tally link)*
- [Open an Issue](https://github.com/SueSystems/WholesomeCalendar/issues/new?labels=feedback&title=%5BFeedback%5D+) with the `feedback` label

### What to Rate

- Design/UI
- Ease of use
- Performance
- Mobile experience
- Web experience
- iOS experience
- Android experience
- Consolidation experience
- Overall

<a id="license"></a>
## 📄 License

WholesomeCalendar is licensed under the [MIT License](./LICENSE).

<a id="author"></a>
## 👤 Author

**Sewe Susan**

- [GitHub: @SueSystems](https://github.com/SueSystems)
- [LinkedIn](https://www.linkedin.com/in/sewe-susan/)

<a id="acknowledgements"></a>
## 🙏 Acknowledgements

Thanks to:

- [Cursor](https://www.cursor.com/)
- [Gemini](https://gemini.google.com/)
- [GitHub Codespaces](https://github.com/features/codespaces)
- [shields.io](https://shields.io/)
- [skillicons.dev](https://skillicons.dev/)
- [GitHub Copilot](https://github.com/features/copilot)

<p align="center">
  Made with ❤️ incorporating AI agents
</p>
