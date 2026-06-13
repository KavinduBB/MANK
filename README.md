# MANK Service International — Website

The official marketing website for **MANK Service International** — academic solutions and technology services for universities, institutes and organizations across Sri Lanka.

A modern, animated, single-page site built with plain **HTML, CSS and JavaScript** (no build step, no dependencies).

## What it covers

- **Academic Solutions** — Drillbit plagiarism & AI-content detection (authorized partner), academic & research tools, university library book supply.
- **Technology Services** — website development, custom software systems, process automation, AI integrations, support & maintenance.

## Structure

```
mank-website/
├── index.html            # the full single-page site
├── assets/
│   ├── styles.css        # design system (brand-blue theme, layout, animations)
│   ├── script.js         # scroll reveals, animated counters, mobile nav, form
│   ├── logo-mark.png     # brand logo (transparent, used in nav/footer/favicon)
│   ├── logo-original.png # full-resolution logo backup
│   └── logo-mark.svg     # earlier vector mark (unused)
├── .gitignore
└── README.md
```

## Run locally

No tooling required — just open `index.html` in a browser. For a local server (recommended so relative paths and fonts behave exactly as in production):

```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

## To do before launch

- [ ] Replace placeholder **contact details** (email, phone, address).
- [ ] Wire up the **contact form** to a backend (e.g. Formspree, Netlify Forms, or a custom API). It is currently front-end only.
- [ ] Swap placeholder **stats** and "trusted by" items for real figures and client names/logos.
- [ ] Deploy (GitHub Pages / Netlify / Vercel) and connect a domain.

## Tech notes

- Fonts: Inter, Space Grotesk, JetBrains Mono (via Google Fonts).
- Fully responsive; respects `prefers-reduced-motion`.
- Brand palette centered on the MANK academic blue with a cyan accent.

---

© MANK Service International. All rights reserved.
