<div align="center">
  <a href="https://uiarshi.github.io/arshi/">
    <img src="https://raw.githubusercontent.com/Uiarshi/arshiartwork/main/assets/banner.svg?v=4" alt="Arshi — Web Developer" width="100%" />
  </a>
</div>

# arshi — personal website

Source of my personal site, live at **https://uiarshi.github.io/arshi/**.

A monochrome single page built with plain HTML, CSS and JavaScript — no framework, no build step, no external requests. It is the web version of my GitHub profile artwork: hero with a typewriter line and an orbiting mark, project cards (Safhe, Dashto, Salam, Sialk), an about section, contact links, and a footer with a large outlined wordmark.

## Highlights

- **Magic mode** — the `✦ Magic` toggle in the header turns the motion layer on or off (stars, dust, shooting star, spotlight, 3D card tilt, magnetic buttons, custom cursor, typewriter). The choice is saved in `localStorage` (`arshi-magic`), and `prefers-reduced-motion` turns it off by default.
- **Self-contained** — Space Grotesk (SIL OFL) is bundled locally; the page loads no third-party scripts, fonts or images.
- **Accessible** — semantic landmarks, visible focus rings, skip link, keyboard-friendly links and buttons, and all decorative layers hidden from assistive tech.
- **Responsive** — tested from 360 px phones to 1440 px desktops with no horizontal overflow.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | The whole page: header, hero, marquee, work, about, contact, footer |
| `assets/style.css` | Design tokens, layout, animation and the `magic-off` overrides |
| `assets/app.js` | Magic toggle, typewriter, stars & dust, scroll reveal, header logic, tilt, magnetics, cursor, copy link |
| `assets/repos.js` | Repositories section: reads the GitHub API for every public repo of [@Uiarshi](https://github.com/Uiarshi), with a hand-kept fallback |
| `assets/fonts/` | Space Grotesk 500 / 700 as woff2 + OFL license |
| `assets/favicon.svg`, `assets/og.jpg` | Favicon and the 1200 × 630 social preview |
| `.github/workflows/static.yml` | Publishes `main` to GitHub Pages |

## Repositories

The **Repositories** section (between *Selected work* and *About*) pulls every public
repository of [@Uiarshi](https://github.com/Uiarshi) straight from
`https://api.github.com/users/Uiarshi/repos` and links each one: name, description,
language (coloured dot), stars and last push. Originals come first, forks after with a
small `fork` badge; the profile repo and `.github` are hidden. If the API is rate-limited
or offline, a hand-written fallback list is rendered instead. Everything links out to
GitHub, and "View all on GitHub" opens `?tab=repositories`.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Deploy

Every push to `main` runs the **Deploy static content to Pages** workflow (`.github/workflows/static.yml`). The site is served from the repository root, so relative URLs keep working under `/arshi/`.

---

© 2026 Arshi — [@Uiarshi](https://github.com/Uiarshi) · [status](https://uiarshi.github.io/arshi/)
