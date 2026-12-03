# EcoSphere â€” AI-Powered Carbon Intelligence Platform

A modern, fully interactive front-end web application for personal and team carbon footprint tracking, AI-style recommendations, and community challenges.

## Features

- **Responsive multi-page application** with working navigation
- **Dark / Light mode** (persisted)
- **Live Carbon Tracker** â€” log transport, energy, food & goods with real emission factors
- **Interactive Dashboard** â€” charts, activity feed, stats, modals
- **AI Insights** â€” prioritized recommendations + what-if scenario simulator
- **Community** â€” challenges, leaderboard, social feed
- **LocalStorage persistence** for logged activities
- **Toast notifications, modals, progress bars** â€” all functional
- Clean modern UI using Tailwind CSS + Chart.js

## Tech Stack

- HTML5 + CSS3 + Vanilla JavaScript
- Tailwind CSS (CDN)
- Chart.js 4
- Inter font
- LocalStorage for data

## How to Run

1. Unzip the archive
2. Open `index.html` in any modern browser
3. Or serve with a local server:
   ```bash
   npx serve .
   # or
   python -m http.server 8000
   ```

All navigation, forms, buttons, charts, theme toggle, and modals work out of the box. No build step required.

## Pages

| Page              | Description                                      |
|-------------------|--------------------------------------------------|
| `index.html`      | Landing / marketing page                         |
| `pages/dashboard.html` | Main overview with charts & stats            |
| `pages/tracker.html`   | Log activities & see live emission estimates |
| `pages/insights.html`  | AI recommendations + scenario simulator       |
| `pages/community.html` | Challenges, leaderboard, social feed         |
| `pages/about.html`     | Project information                          |

## Domain Relevance

EcoSphere addresses a real-world need: making carbon emissions visible and actionable for individuals and organizations. Features align with GHG Protocol principles and support climate action, ESG reporting, and behavior change.

## Note on Scale

This is a complete, production-quality **front-end demonstration**. A full enterprise system with backend services, authentication, databases, ML pipelines, audit trails and multi-tenant architecture would easily exceed hundreds of thousands of lines of code. This project focuses on a polished, working user experience that can be extended.

---

Built with care for climate action â€¢ 2026

## Improvements

- Carbon tracker input validation
- Responsive dashboard charts
- Persistent AI insights action plan
- Community challenge participation
- Emission factor methodology documentation
- Accessible mobile navigation
- LocalStorage error handling
- CSV carbon activity report export

## Data storage

Activity data and preferences are stored locally in the browser. Clearing browser site data may remove locally stored information.

## CSV reporting

The dashboard provides a CSV download of locally stored carbon activity records.

## Limitations

Emission factors and recommendations are illustrative estimates. Actual emissions vary by location, supplier and methodology.

## Usage Guidance

### Recording activities

1. Open the Carbon Tracker page.
2. Select the activity category.
3. Enter an amount using the unit requested by the form.
4. Review estimated emissions before saving.

### Understanding estimates

Emission estimates depend on the factors supplied with the project. They are intended for awareness and comparison, not independently verified reporting.

### Browser storage

Clearing browser site data may remove locally stored application information.
