# CLAUDE.md

Project context for Claude Code working in this repo.

## What this is

Avani Kala's personal portfolio site, hosted at **https://avanikala.github.io** via GitHub Pages. Single-page Jekyll-compatible static site (pure HTML/CSS/JS — no Liquid templating, so Jekyll just passes files through).

## Stack

- **Hosting:** GitHub Pages (user site, repo `avanikala/avanikala.github.io`, `main` branch)
- **Build:** None — Jekyll on GitHub Pages serves `index.html` directly
- **Fonts:** Inter (Google Fonts CDN)
- **Icons:** Font Awesome 6.5 (CDN)
- **JS:** Vanilla, no framework

## File map

```
.
├── _config.yml                    # Jekyll site metadata
├── index.html                     # Single-page portfolio (all sections)
├── assets/
│   ├── css/style.css              # All styles (responsive, dark hero + light body)
│   ├── js/main.js                 # Navbar scroll, mobile menu, fade-in animations
│   └── resume/CV_AvaniKala_DataEngineer.pdf
├── .gitignore
└── CLAUDE.md
```

## Section anchors in `index.html`

`#home` (hero) → `#about` → `#skills` → `#experience` → `#projects` → `#contact`

## How to update content

| Change | Where to edit |
|--------|---------------|
| Bio / about copy | `index.html` § About + Hero |
| Add a skill | `index.html` § Skills — drop a `<span class="tag">…</span>` into the right `.skill-category` |
| Add a job | `index.html` § Experience — copy a `.timeline-item` block, place at top (most recent first) |
| Add a project | `index.html` § Projects — copy a `.project-card` block; remove the `.project-card-placeholder` once enough real projects exist |
| Replace resume | Drop new PDF at same path `assets/resume/CV_AvaniKala_DataEngineer.pdf` (or update both `<a href>` references in `index.html` if filename changes) |
| Update social links | `index.html` — search for `github.com/avanikala`, `linkedin.com/in/avanikala`, `avanikala21@gmail.com` |
| Tweak colors | `assets/css/style.css` top — CSS custom properties under `:root` |

## Design system (in CSS variables)

- Hero bg: `--color-hero` (#0f172a navy)
- Body sections: white / `--color-bg-alt` (#f8fafc) alternating via `.section-alt`
- Primary blue: `--color-primary` (#2563eb)
- Hero accent: `--color-accent` (#38bdf8 sky)
- Text: `--color-text` (slate-900) / `--color-text-muted` (slate-600)

## Deploy

GitHub Pages auto-deploys on every push to `main`. Site live ~1 min after push at https://avanikala.github.io.

```powershell
git add .
git commit -m "describe change"
git push
```

## Local preview

Just open `index.html` directly in a browser — no build step needed. Or serve from this directory:

```powershell
python -m http.server 8000
# → http://localhost:8000
```

## Things NOT to do

- Don't add Liquid `{% %}` / `{{ }}` templating unless you're prepared to set up a Jekyll layout system. Right now everything is static and renders the same locally as on GitHub Pages.
- Don't rename `index.html` — GitHub Pages requires it at repo root for user sites.
- Don't commit `_site/` (already in `.gitignore`).
