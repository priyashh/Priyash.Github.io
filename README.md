# Priyash — Research Portfolio

A lightweight academic research portfolio published with GitHub Pages.

## Website sections
- **Home** — introduction and selected work
- **Research** — project directory and individual project records
- **Journal** — chronological research activity feed with project filters
- **Project pages** — research question, motivation, methods, evidence, limitations, outputs and a dated project timeline
- **Papers & outputs** — working papers, literature reviews, datasets, code and downloadable files when released
- **Profile** — education, research interests, methods and contact links

## How research updates are maintained
Priyash does not need to edit code. Send the assistant a note in ordinary language with:
1. Which project it belongs to
2. The date (and time, if known)
3. What was done, decided, read, tested or discovered
4. Any source, dataset, paper or repository link that should be attached

The assistant can then add the entry to the project's journal and chronological feed, update the project record, and connect any new output. If the exact time was not recorded, the entry will show its date without inventing a time.

## Adding a paper or PDF
When a paper is ready to share, provide the final PDF and its project name. It can be placed in the repository under `papers/`, embedded for browser reading, and linked for download from both the papers library and the project's journal timeline. Drafts and works in progress must remain clearly labelled.

## Technical structure
- `index.html` — homepage
- `research.html` — project directory
- `project.html?id=<project-id>` — individual project record and timeline
- `journal.html` — global journal and project filters
- `papers.html` — research outputs library
- `assets/data.js` — single source of truth for projects and journal entries
- `assets/app.js` — homepage interactions
- `assets/pages.js` — dedicated page rendering
- `assets/style.css` — design system and responsive layout
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment

## Publishing
Changes pushed to the `main` branch trigger the GitHub Pages deployment workflow automatically.

## Content integrity
The initial project summaries and journal entries are prototype descriptions based on the current portfolio brief and resume. They are not claims of peer review, publication or completed findings. Priyash should review any research statement before it is represented as a final conclusion.

## Contact
Email: priyashvasava@outlook.com  
GitHub: https://github.com/priyashh  
LinkedIn: https://linkedin.com/in/priyashvasava
