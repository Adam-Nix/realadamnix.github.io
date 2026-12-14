# Design rules for this site (anti "vibe-coded" look)

Adam's goal: redesign the site so it does NOT look AI-generated or like default Bootstrap.
Read this before touching any HTML/CSS.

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
