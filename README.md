# Yechan Yang — Personal Website

A static academic website, published at <https://santachan.github.io/>.

## Repository layout

```text
index.html                Home, research directions, selected publications, updates
about.html                Education, research experience, and skills
publications.html         Complete paper and poster archive
research.html             Research vision, diagram, and motivation
updates.html              All news and milestones
Yechan_Yang_CV.pdf         Current CV
assets/
  affiliations/           Institution logos
  css/styles.css          Shared layout and typography
  images/profile.webp     Profile photo
  js/script.js            Automatic Researcher / Engineer typing
  js/cursor.js            Shared pointer follower
  research/               Research diagram and illustrations
drawings/                 Original personal artwork retained for future use
```

## Editing

- Update content directly in the relevant HTML page; no build step is required.
- Keep the three selected papers on Home in the chosen order. The complete archive is on Publications.
- Keep the biography on Home; About contains education, experience, and skills.
- Skills distinguish MEA recording and in vivo electrophysiology, AI and signal analysis, and development tools.
- Research overview opens in a new tab. Its diagram and narrative share the same reading width.
- Add new milestones to `updates.html` and keep the four most recent on Home.
- Replace the CV at its existing path so links continue to work.

## Local preview

From the repository root, run:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Publishing

Publish changes to `main` in [santachan/santachan.github.io](https://github.com/santachan/santachan.github.io). GitHub Pages serves that repository root. All local links are relative so the site works at the project URL. `.nojekyll` keeps the site as plain static files.

The site uses Noto Sans KR. Typing starts automatically, and the native mouse pointer stays visible alongside the follower. The cursor behaviour is independently implemented in `assets/js/cursor.js`.

`.gitignore` excludes local previews and editor files; `.gitattributes` keeps source line endings consistent.
