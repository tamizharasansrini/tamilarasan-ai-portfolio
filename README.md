# Tamilarasan S. — Generative AI Engineer Portfolio

A premium, editorial-style personal portfolio built with HTML, CSS and vanilla
JavaScript. Warm off-white canvas, deep charcoal type, electric blue and violet
accents, asymmetric layouts, bento grids and subtle motion.

No framework, no build step, no external dependencies beyond Google Fonts.

## Files
- `index.html` — page structure and all content
- `style.css` — design system, layout, animations and responsive rules
- `script.js` — mobile navigation, active section tracking, scroll progress,
  reveal-on-scroll, hero spotlight and copy-email
- `server.js` — zero-dependency local development server pinned to port **7500**

## Run locally
The development server is pinned to port **7500**.

```powershell
npm start
```

Then open http://localhost:7500

Alternative without Node.js:

```powershell
python -m http.server 7500
```

If port 7500 is occupied, find and stop the process holding it (the server will
not silently switch ports):

```powershell
Get-NetTCPConnection -LocalPort 7500 -State Listen
Stop-Process -Id <OwningProcess> -Force
```

## Sections
1. Hero — name, identity, tagline, introduction, CTAs, social links, AI workflow visual
2. About — story, approach, focus areas and quick facts
3. What I Build — bento grid of build types
4. Technical Expertise — categorized stack (no invented ratings)
5. Featured Work — NovaTech Employee AI Assistant (live) and Crisis Tweet Analytics
6. Engineering Approach — four-step process
7. Currently Exploring
8. Journey — experience and education
9. Achievements & Certifications — editable placeholders
10. Beyond Coding — editable personal interests
11. Contact and footer

## Real project links
- NovaTech live demo: https://novatech-employee-ai-assistant.onrender.com/
- GitHub: https://github.com/tamizharasansrini

## Still to personalize (search `index.html` for `EDIT:` and `[ ... ]`)
- **Your story** in About — how you discovered AI, what you enjoy building, and
  the team or problem you want to work on
- **Project repository URLs** — the project cards currently link to your GitHub
  profile; replace the `EDIT:` commented links with the exact repo URLs
- **NovaTech screenshot (optional)** — the live demo currently uses a CSS
  "representative interface preview". To use a real screenshot, add an image to
  an `assets/` folder and swap `.app-window` for an `img` (see the `EDIT:`
  comment in the project markup)
- **Achievements & Certifications** — replace the placeholder cards with real
  awards, certifications, issuers and years
- **Beyond Coding** — add your real interests and a short personal line
- **LinkedIn (optional)** — not included because no URL was provided

## Notes
- All copy is based on the information supplied; no achievements, metrics or
  performance results have been invented.
- Skill areas are listed without percentage bars or ratings.
- `prefers-reduced-motion` is respected and all sections are keyboard accessible.
