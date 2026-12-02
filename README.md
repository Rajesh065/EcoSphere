# EcoSphere — AI-Powered Carbon Intelligence Platform

A modern, fully interactive front-end web application for personal and team carbon footprint tracking, AI-style recommendations, and community challenges.

## Features

- **Responsive multi-page application** with working navigation
- **Dark / Light mode** (persisted)
- **Live Carbon Tracker** — log transport, energy, food & goods with real emission factors
- **Interactive Dashboard** — charts, activity feed, stats, modals
- **AI Insights** — prioritized recommendations + what-if scenario simulator
- **Community** — challenges, leaderboard, social feed
- **LocalStorage persistence** for logged activities
- **Toast notifications, modals, progress bars** — all functional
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

Built with care for climate action • 2026
