# XIE MINGZHOU — Data Science Portfolio

Personal website for CISC7204, University of Macau, based on the confirmed Coordinator / Developer contribution to Class K — Team 03.

Website: https://xiemingzhou.github.io/7204final-hotel/
Team project: https://github.com/xiemingzhou/hotel-booking-analysis

## What is personal and what is shared

The site focuses on my confirmed work in scope coordination, Python data preparation, room-rate analysis, channel comparisons and Notebook/Dash integration. Figures, source data and the complete four-question analysis are team deliverables. It does not claim sole authorship of the project.

## Contents

- `index.html`, `styles.css`, `app.js`: responsive, buildless portfolio.
- `assets/`: original F3/F7/F8 chart PNGs, a saved actual application screenshot and a local SVG favicon.
- `data/`: full-data summary CSVs, copied without numerical edits from the team repository.
- `docs/`: attribution and publication notes.

## Run locally

```text
python -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/. The site is static: no package installation, API keys, database, login or build step. The channel switch chooses between existing aggregate results; it does not run Python or merge sources. With JavaScript disabled the booking result is visible and links to the profile chart and CSV remain available.

## Run the actual analysis or dashboard

Use the linked team repository and its `code/README.md`. It contains both full datasets, the dependency list, an executed Notebook, code, tests and audits. GitHub Pages hosts this portfolio, not the Python Dash server. Dashboard startup is `python app.py`, followed by http://127.0.0.1:8050/ on the same computer.

## Publication

GitHub Pages project site: repository `7204final-hotel`, branch `main`, source root `/`. Keep `.nojekyll`. No private contact details, student IDs, raw customer identifiers or credentials are required by this site. Institution, name and project links identify the work.

## Verification and feedback

Local and published-site checks are recorded separately in the submission materials. A new peer review of this portfolio is still pending; do not treat the project's 18 November Q&A as a completed website usability test. A peer checklist is supplied to the author outside this public repository.

## Attribution

See `docs/ATTRIBUTION.txt`. Original figures and CSVs come from the shared hotel project. Development used AI coding assistance; the scope and claims remain the author's responsibility.
