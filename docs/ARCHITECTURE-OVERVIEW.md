# EcoSphere Application Architecture

## Project structure

EcoSphere separates its application into page templates, styles, scripts and data.

- `index.html` provides the landing experience.
- `pages/` contains individual application pages.
- `css/` contains shared presentation rules.
- `js/` contains browser-side application behavior.
- `data/` contains supporting project datasets.

## Design responsibilities

HTML defines page structure and content. CSS controls layout and presentation. JavaScript handles interactions and application behavior.

## Maintenance

Keep shared functionality in appropriate reusable modules. Avoid duplicating page-specific logic across unrelated files.

## Future architecture improvements

- Add automated integration tests.
- Document shared JavaScript interfaces.
- Establish consistent error handling.
- Review dependencies before introducing new services.