# Priyash — Research Portfolio

A lightweight academic research portfolio published with GitHub Pages.

## Current workflow
The Research page starts empty. Create a project when a new line of inquiry begins. The Journal page accepts project-linked or general/unassigned notes, and an unassigned note can be associated with a project later using its project selector.

## Important: local editor vs public website
GitHub Pages is static. The project creator and journal editor save to the current browser's local storage; they do not write directly to GitHub or publish to other visitors. This avoids placing a private GitHub token in public website code.

To publish:
1. On the Journal page, choose **Export my entries**. The downloaded JSON includes projects and entries saved in that browser.
2. Share that JSON file with the portfolio maintainer/assistant.
3. The public data file `assets/published-data.js` is updated and committed to this repository.
4. GitHub Actions deploys the public version automatically.

Browser-local drafts remain private to that browser until exported. They are not synced across devices or browsers.

## Website sections
- **Home** — introduction, current projects and latest published journal entries
- **Research** — create and view projects; empty-state links to the journal and work-in-progress section
- **Journal** — write entries with date/time, optional project association, drafts, filters and JSON export
- **Project pages** — project question, context, methods, evidence, limitations, outputs and associated timeline
- **Papers & outputs** — empty until an actual paper or output is ready to share
- **Profile** — education, research interests, methods and contact links

## Technical structure
- `index.html` — homepage
- `research.html` — project directory and project creator
- `journal.html` — journal editor and chronological feed
- `project.html?id=<project-id>` — individual project record and timeline
- `papers.html` / `paper.html` — output library and paper reader
- `assets/published-data.js` — public, committed project and journal data
- `assets/data.js` — merges published data with browser-local work
- `assets/pages.js` — dedicated page rendering and editor behaviour
- `assets/app.js` — homepage interactions
- `assets/style.css` — responsive design
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment

## Content integrity
Do not describe a project as published, peer-reviewed or complete unless that is accurate. Drafts and works in progress must be labelled clearly.

## Contact
Email: priyashvasava@outlook.com  
GitHub: https://github.com/priyashh  
LinkedIn: https://linkedin.com/in/priyashvasava
