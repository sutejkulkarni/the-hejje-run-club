# The HEJJE Run Club — Redesigned Static Website

A modern, minimalist, responsive static website for **The HEJJE Run Club** (`thehejjerunclub.com`), preserving the club's original brand palette, typography, photography, copy, and external integrations while elevating visual hierarchy, accessibility, and code maintainability.

## Project Structure

```text
the-hejje-run-club-redesigned/
├── index.html          # Home page (Hero, Why Hejje, Manifesto, Cohorts, Distances, UESCA, Training Structure, Next Steps, Programs, FAQ)
├── about-us.html       # About page (Hero, Who We Are, Philosophy, Coach & Founder Shiva, Core Operational Process)
├── css/
│   └── styles.css      # Modular design system tokens, layout rules, responsive grids, and accessibility styles
├── js/
│   └── main.js         # Vanilla JS controller for sticky header, mobile drawer, ARIA tabs, and FAQ accordion
├── images/             # All original brand logos, photography, badges, and icons
├── CNAME               # Custom domain configuration (thehejjerunclub.com)
└── README.md           # Setup, local execution, and deployment guide
```

## Running Locally

Because this is a zero-build static site, you can run it locally using any lightweight HTTP server:

### Option 1: Python Built-in HTTP Server
```bash
cd the-hejje-run-club-redesigned
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 2: Node.js (`serve` or `http-server`)
```bash
npx serve .
```

### Option 3: VS Code Live Server
Open the folder in VS Code and click **Go Live** on `index.html`.

## Deployment

This project retains the `CNAME` file (`thehejjerunclub.com`) and standard root-relative paths (`css/styles.css`, `js/main.js`, `images/*`), making it directly compatible with GitHub Pages or any static hosting provider once you review and approve the files.
