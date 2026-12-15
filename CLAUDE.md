# Design rules for this site (anti "vibe-coded" look)

Adam's goal: redesign the site so it does NOT look AI-generated or like default Bootstrap.
Read this before touching any HTML/CSS.

## Current direction (Dec 2026): keep the existing site, make it more personal
Adam reviewed many redesigns (space scene, dashboard, editorial, terminal, etc.) and prefers the site he has:
dark cards, his own NYC skyline photo as the hero, the terminal demo.
Do NOT propose full redesigns again unless he asks. Improve the existing site in small steps.
- Bootstrap CSS/JS was removed (Dec 2026); all styling is hand-written in styles.css. Only Bootstrap Icons (bi-*) remain, from the CDN.
- CSS system: notched clip-path .panel with an amber status-light bar, .chip port labels, dashed .timeline cable, bento .home-grid (grid-template-areas), CSS-only scroll progress and .reveal (scroll-driven animations), mobile menu via .menu-btn in script.js.
- Dark mode: charcoal page (#171615) with darker recessed panels (#0f0f0e), chosen Dec 2026 over slate navy, ink navy and brown-tinted panels; light mode unchanged.
- styles.css and script.js are linked with ?v=N; bump N on every CSS/JS change so browsers do not use a cached old file.
- Accent is amber, defined once in styles.css (:root --accent / --accent-rgb / --on-accent, with dark-mode values in body.dark-mode). Never hard-code accent colours.
- Hero is left-aligned, with a "Shot by me · New York City" credit (the photo is his).
- Ideas offered but not yet chosen: interactive terminal using his real home lab, adding his Just Lift app as a project, a Dell results highlight strip, left-aligning the other pages' headers.
- An editorial redesign (off-white, Fraunces serif, orange accent) was built and rejected.

## Known tells of AI/vibe-coded sites (from web research, Dec 2026; practitioner opinion, not hard evidence)
- Typography: Inter / Roboto / Arial / system default everywhere; one font weight doing all the work.
- Colour: purple-to-blue gradients, gradient text for emphasis, cyan/neon accent on near-black, default Tailwind/Bootstrap palettes.
- Surfaces: soft grey shadows on floating cards, glassmorphism, rounded-everything, coloured left-border cards, everything in identical cards.
- Layout: the same skeleton (centred hero -> 3 feature cards -> stats row -> CTA), everything centred, conventional hierarchy, spacing that is "almost right".
- Details: emoji/icon-in-circle feature blocks, bouncy easing and fade-up-on-scroll everywhere, button hierarchy with no logic, "01 / Section" mono eyebrow labels, generic copy, em-dashes.
- Cause: models reproduce the most common training-data patterns; fix with explicit constraints, not "make it nicer".

## Rules to follow instead
1. Commit to ONE specific aesthetic direction and apply it consistently; no mixing of trends.
2. Pick fonts and a palette deliberately (not Inter, not purple/blue, not neon-on-black). Use at most 2 typefaces.
3. Avoid card grids as the default container. Use lists, tables, asymmetric or editorial layouts, real hierarchy.
4. Left-align by default; centre only rarely and on purpose.
5. Use real content, real projects, screenshots and specifics from Adam's work, not filler.
6. Motion sparingly and with purpose; no decorative gradients, glass or glow.
7. Final check: if it looks like it could have come from a generic prompt, keep iterating.

## Sources
- https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh
- https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9
- https://www.mindstudio.ai/blog/avoid-vibecoded-landing-pages
- https://dev.to/kaplich/i-analyzed-100-vibe-coded-websites-and-found-these-common-mistakes-5275
- https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list
- https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c
