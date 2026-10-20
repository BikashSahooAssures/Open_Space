# Design and content blueprint

The central idea is “Confidence in every release”: a portfolio that makes QA
engineering tangible through connected UI/API/data layers.

## Page progression

1. Hero: name, QA positioning, resume download, project action, documented metrics
   and a logo-based quality diagram.
   A tool showcase follows, with locally hosted brand marks and official links.
2. About: testing approach, career direction, approved social/contact links.
3. Expertise: one wrapping series of tool and practice capsules, including
   Playwright and Behave, without separate exploring/working-knowledge rows.
4. Experience: dates, employer, contributions, expandable details and award.
5. Selected work: two text cards containing the complete project case studies.
6. Framework: five selectable stages and a clearly labeled example folder tree.
7. Education: degree and professional training, without invented credential dates.
8. Contact: validated private inquiry form and LinkedIn fallback.
9. Footer: navigation, copyright and privacy disclosure.

## Visual system

- The Emerald Executive dark theme uses a deep forest `#071a14` foundation,
  emerald `#10b981` interaction accents and muted gold `#d6b968` details.
- The light theme translates the same visual language to soft white surfaces
  with darker emerald and teal accents for readable contrast.
- Local system typography avoids font network requests; headings use restrained
  weight, tight spacing and responsive sizes.
- Max content width 1160 px, 1280 px on large displays.
- Section spacing 108 px desktop, 60 px small mobile.
- Translucent forest surfaces, emerald glows, fine borders and restrained shadows
  communicate depth while keeping the text hierarchy clear.
- Rounded actions and grouped surfaces use a consistent 12â€“18 px radius range.
- Lucide icons and locally hosted tool logos, including ChatGPT, Codex and Claude Code.
  See `LOGOS.md` for asset sources and licensing.
- Motion: subtle hero fade and hover transitions, honoring reduced motion.

## Accessibility and interaction

Semantic landmarks and heading order, a skip link, visible keyboard focus,
explicit field labels, focus on invalid inputs, and a live submission status.
Quality Engineering logo links support hover and keyboard-focus feedback.
Native `<details>` supports experience and privacy
disclosures. Theme preference persists locally when storage is available.
The contact form uses clear placeholders and an inline privacy notice; there is
no checkbox requirement in either the UI or API.

Browser tests check keyboard interaction and overflow at 320, 390, 768, 1024 and
1440 px. Automated checks do not establish complete WCAG conformance; a human
screen-reader review remains valuable before launch.

## Keeping the implementation small

One page does not need React Router. Resume content is static JSON rather than
database-driven CRUD. PostgreSQL stores only private messages and expiring abuse
counters. There are no fake project links, fabricated test runs, analytics,
accounts, admin forms, external fonts or a second Node backend.

## October 2026 visual refresh

The owner requested tool logos and a more striking portfolio UI. The current
Emerald Executive uses a flush glass navigation bar, a forest/emerald/gold
palette, a framed hero diagram, a recognition card, a responsive tool grid and
stronger project-card hierarchy. Theme overrides live in
`frontend/src/styles/aurora-theme.css` so future visual changes remain separate
from component content and layout.
Logo hover effects remain subtle; reduced-motion mode removes movement.

References reviewed: [Brittany Chiang](https://brittanychiang.com/) for clear
professional hierarchy and [Rauno Freiberg](https://rauno.me/) for restrained
presentation and interaction detail. These are design references, not a claim
that the sites are currently ranked as trending. No layout, copy or code was
copied from those portfolios.
