# Spiral — OFFBRAND-style Static Site
One-page site with A3 layout (Home/Features/Work/Clients/Pricing/Contact) and motion pack (B1–B6).

## Files
- index.html — structure and CDN libraries (GSAP/ScrollTrigger/Flip/Lenis/SplitType)
- styles.css — clean white aesthetic (C3) and layout
- script.js — interactions (B1–B6)
- assets/logo.svg, assets/favicon.svg

## Deploy
1. Create a new GitHub repo (e.g., `spiral-offbrand`).
2. Upload all files (keep folder structure).
3. In Vercel: Add New Project → Import from GitHub → select repo → Framework: **Other** → Deploy.

## Edit
- Hero headline: index.html → `#hero h1`
- Work tiles: index.html → `.work-card` blocks (change titles and descriptions)
- Pricing: index.html → `#pricing .plans`
- Brand colors: styles.css `--brandA/--brandB`
