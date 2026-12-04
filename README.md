# Kharcha

A small, fast personal expense tracker. Add income and expenses, filter by month, see spending by category in a donut chart, and export to CSV. No sign-up and no backend: your data stays in your browser (`localStorage`).

**Live demo:** `https://<your-username>.github.io/kharcha/` (after you enable GitHub Pages, see below)

## Features
- Add and delete income and expense entries
- Month and type filters; balance, income and spent totals update instantly
- Donut chart of spending by category, drawn with plain SVG
- CSV export of the current view
- Responsive layout, automatic dark mode, keyboard accessible
- Data is escaped before rendering, so notes can't inject HTML

## Tech
Vanilla HTML, CSS and JavaScript. No framework, no build step.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Deploy with GitHub Pages
1. Create an empty repo named `kharcha` on GitHub.
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Kharcha expense tracker"
   git branch -M main
   git remote add origin https://github.com/<your-username>/kharcha.git
   git push -u origin main
   ```
3. On GitHub: Settings → Pages → Deploy from a branch → `main` / root → Save.

## Ideas to extend
- Monthly budget with a progress bar
- Edit existing entries
- Recurring expenses
- Rewrite in React or add a backend (Node + SQLite) to practise full-stack

## License
MIT
