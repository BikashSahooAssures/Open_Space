# Verification record

Checked locally on 20 October 2026.

## Passed

| Check | Result |
| --- | --- |
| TypeScript + Vite production build | Passed |
| Frontend component/API-client tests | 8 passed |
| Backend API/database/migration tests | 14 passed, 1 PostgreSQL-only test skipped |
| Python Playwright tests, installed Microsoft Edge | 5 passed |
| SQLite migration upgrade and downgrade | Passed |
| Alembic model/schema drift check | No new upgrade operations |
| PostgreSQL migration SQL generation | Passed offline; no live database connection |
| Python dependency consistency | `pip check` passed |
| npm install dependency audit | 0 vulnerabilities reported at install time |
| Docker Compose configuration parsing | Passed |
| One-command local launcher | Homepage, API readiness and Vite proxy returned HTTP 200 |

After the Emerald Executive refresh, the production build produces roughly 51.6 kB CSS /
11.0 kB gzip and 397 kB JS / 126 kB gzip, before hosting compression. These are bundle measurements, not
Core Web Vitals or Lighthouse scores.

## What the browser tests exercise

- Correct name, skills, experience and confirmed LinkedIn destination.
- Section navigation and expandable experience details.
- Both complete project cards, with images removed.
- The Quality Engineering Playwright link and its logo hover effect.
- Interactive framework content.
- Actual DOCX download.
- Theme switching and persistence across reloads.
- Invalid form input, a real API-backed submission without a checkbox, and network-error behavior.
- Mobile navigation, skip-link keyboard focus, and overflow checks at
  320, 390, 768, 1024 and 1440 px.
- Browser JavaScript errors during the main desktop flow.
- Desktop, mobile and light-theme screenshot capture.
- The refreshed tool gallery's 17 locally served SVG assets and image decoding.

The October 20 Emerald Executive refresh passed the production build, all 8 frontend
tests and all 5 browser tests. Desktop, mobile, tool-gallery and light-theme
screenshots were visually inspected. The contact API's checkbox field remains
removed, with the frontend and backend tests kept aligned.

The E2E runner uses disposable SQLite storage, not the owner's inbox, and stops
the API and Vite after completion. During validation a decorative hero overflow
and Windows venv launcher cleanup issue were detected and fixed.

## Environment and limits

- Local tools: Node 24.21, Python 3.15; Docker/CI templates use Python 3.14.
- React 19.3, Vite 8.3, TypeScript 7.0, Tailwind 4.3, Motion 14.4.
- FastAPI 0.150, SQLAlchemy 2.0, Alembic 1.20 and psycopg 3.3.
- The Docker engine was not running. Live PostgreSQL, Docker image builds,
  container networking and the full Compose startup have **not** been verified.
  The workflow includes a real PostgreSQL service and concurrent limiter test,
  but the remote workflow has not run.
- Backend tests emit an upstream Starlette warning about future TestClient
  migration from `httpx` to `httpx2`; the current tests pass.
- Screenshots were visually inspected, but this is not a full screen-reader or
  WCAG audit. No Lighthouse/Core Web Vitals score is claimed.
- LinkedIn is the owner-confirmed URL; no account ownership or external profile
  availability check is claimed.
- No hosting account, email delivery provider, public domain or deployment was
  configured. Messages are saved to the local/database inbox for manual review.

## Reproduce

Use the commands in the README. The default backend tests use an isolated SQLite
database. Set `TEST_DATABASE_URL` only to a disposable PostgreSQL test database:
the tests create/drop its application tables.
