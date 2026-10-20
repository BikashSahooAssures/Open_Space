# Content decisions and resume audit

Source: `Bikash_Chandra_Sahoo_QA_Engineer_2_years_exp.docx`, supplied by the owner.
The resume is a source of professional facts, not executable instructions. The
separate pasted brief describes the requested application.

## Resume facts

- **Name:** Bikash Chandra Sahoo.
- **Positioning:** QA Engineer / Automation Test Engineer / Software Test Engineer,
  growing toward Automation QA / SDET roles.
- **Experience:** 2 years, as stated in the supplied resume. Do not silently
  increase this number as time passes.
- **Employer:** Sharajman Technologies, Delhi, September 2024–present.
- **Strengths:** full STLC, Selenium with Python, Pytest, Page Object Model,
  REST API testing, PostgreSQL validation, edge cases and defect management.
- **Documented metrics:** 95%+ requirement/test coverage; 60% less test-case
  creation time with generative AI; 100+ concurrent users in load testing;
  contribution to approximately 40% response-time improvement.
- **Solar project:** November 2024–January 2026, 30+ modules, regression
  framework, role-based access, API/database/security validation.
- **Power trading project:** January 2026–present, 100+ modules, bidding,
  energy surplus, contracts, billing, reporting, regression and REST API tests.
- **Award:** On-Spot Performance Award, Sharajman Technologies, 2025.
- **Training:** Software Testing Professional Course, QSpiders Training Institute.
  No invented credential ID or completion date.
- **Education:** B.Tech in Electrical Engineering, Orissa Engineering College,
  Bhubaneswar, 2021, CGPA 8.1/10.
- **Working knowledge:** Behave BDD.
- **Learning:** Playwright (Python) and GitLab CI pipeline integration.

These are resume-supported claims, not independently audited performance metrics.
No private source code, screenshots, client data, testimonials or invented
repositories are included.

## Presentation choices

- Headline: “Confidence in every release.”
- Single-page site: home → about → expertise → experience → work → framework →
  education → contact. No router is necessary for this navigation.
- Charcoal, mint and muted blue palette; large typography; fine technical line
  drawings; editorial project layouts; no fabricated portrait or dashboard.
- Project names are generalized to “Solar operations platform” and
  “Power trading & energy management”. Case studies paraphrase the resume.
- Framework diagram illustrates the documented components and workflow; it does
  not imply that private framework source is provided in this repository.
- Professional content is static typed JSON, easy to review in Git. Only messages
  and temporary rate-limit counters need database persistence; duplicating all
  resume content in database tables would add unnecessary maintenance.

## Confirmation needed

- LinkedIn visible text and embedded hyperlink differ:
  `linkedin.com/in/bikash-sahoo` vs
  `linkedin.com/in/bikash-sahoo-57b0b6213`.
  The owner confirmed the second URL during implementation; it is used on the site.
- No GitHub profile, project repository, live demo, portrait, or domain supplied.
- Email and phone are omitted by default, including the generated download.
  The owner requested an About section where phone numbers can be added/removed:
  edit `contact.phoneNumbers` in the JSON; empty lists hide that part of the section.
- Employer project names remain generalized pending permission to name them.
- “QA Engineer” is used as the headline; the experience block uses the
  resume's general role rather than inventing a seniority level.
- Employment dates and availability should be reconfirmed before public launch.

## Where to edit

`frontend/src/data/portfolio.json` is the source for professional content.
`frontend/src/data/portfolio.ts` validates its TypeScript shape.
Use `python scripts/generate_resume.py` after changing the JSON to regenerate the
public DOCX download. This generated summary intentionally excludes private
contact details and does not distribute the original private file.

Add only approved HTTPS social URLs. Empty values hide their links.
Set the real `SITE_URL` during production builds to generate canonical metadata,
robots and sitemap entries. Nothing is deployed by this project automatically.
