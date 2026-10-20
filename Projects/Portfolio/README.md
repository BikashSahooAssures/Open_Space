# Bikash Chandra Sahoo — QA & Automation Portfolio

A personal portfolio built from Bikash's supplied resume, with a React frontend,
a Python contact API and PostgreSQL storage. Includes a SQLite learning mode so
you can start without Docker.

**Start here:** read the quick start below, then [the beginner's guide](docs/BEGINNER_GUIDE.md).
All professional content lives in [one JSON file](frontend/src/data/portfolio.json).
Nothing has been published or deployed.

![Desktop preview](docs/images/desktop-hero.png)

[Full desktop page](docs/images/desktop.png) · [Mobile page](docs/images/mobile.png) · [Light theme](docs/images/light.png)

[Tool-logo showcase](docs/images/desktop-toolkit.png) · [Logo editing guide](docs/LOGOS.md)

## What works

- Responsive dark/light themes, mobile navigation and keyboard-friendly controls.
- Resume-based About, skills, experience, education, training and award sections.
- Two complete text-only employer-project case studies with generalized project names.
- Interactive Selenium/Python/Pytest/POM framework walkthrough.
- Downloadable public DOCX resume generated from the website content.
- Optional About-section phone numbers and email, controlled from one data file.
- Contact form with validation, pending/success/failure states, database persistence,
  honeypot protection and shared database rate limits.
- Private inbox tools, Alembic migrations, unit/integration/browser tests.
- Docker Compose and a GitHub Actions workflow.

LinkedIn uses the URL confirmed by the owner. No GitHub URL was supplied.
Phone numbers, email and original client project names are hidden by default.
See [the content audit](docs/CONTENT.md) for facts and presentation decisions.

## Architecture

```text
Browser → React + TypeScript + Vite + Tailwind + Motion + Lucide
              │
              └─ POST /api/contact → FastAPI + Pydantic
                                      │
                                      └─ SQLAlchemy → PostgreSQL

Local learning option: SQLite instead of PostgreSQL
Public resume content: typed JSON bundled with React, not duplicated in a database
```

Node runs frontend development/build tools. FastAPI is the only application
backend. A single-page layout uses native section links, so no router is needed.
Contact submissions are stored for owner review; **email notifications are not
configured**. A successful form response means the message was saved.

## Directory map

```text
Portfolio/
├── frontend/
│   ├── public/               # Favicon and generated public resume
│   ├── src/
│   │   ├── components/       # Navbar, hero diagram, shared UI
│   │   ├── data/             # Your editable professional content
│   │   ├── hooks/            # Theme state
│   │   ├── sections/         # One component per homepage section
│   │   ├── services/         # HTTP calls to FastAPI
│   │   ├── styles/           # Design tokens and responsive CSS
│   │   ├── test/             # Component and API-client tests
│   │   ├── types/            # TypeScript data contracts
│   │   ├── App.tsx           # Page composition
│   │   └── main.tsx          # React entry point
│   ├── scripts/seo.mjs       # Domain-aware SEO output
│   ├── nginx.conf            # Static hosting and /api reverse proxy
│   └── package.json          # Frontend scripts and dependencies
├── backend/
│   ├── app/
│   │   ├── api/              # HTTP endpoints
│   │   ├── core/             # Environment and request limits
│   │   ├── db/               # Database connection/session
│   │   ├── models/           # Database table definitions
│   │   ├── schemas/          # Request/response validation
│   │   ├── services/         # Saving messages and rate limiting
│   │   ├── main.py           # FastAPI entry point
│   │   └── manage.py         # Private command-line inbox
│   ├── alembic/              # Version-controlled schema changes
│   ├── tests/                # API, persistence and migration tests
│   ├── pyproject.toml        # Python dependencies/package configuration
│   └── requirements-lock.txt # Exact tested dependency versions
├── e2e-tests/                # Python Playwright browser tests
├── scripts/                 # Launchers, test runner, resume generator
├── docs/                    # Learning, content, deployment, verification
├── .github/workflows/       # CI when Portfolio is the repository root
├── .env.example             # Docker configuration template
└── docker-compose.yml       # PostgreSQL + migration + API + frontend
```

## Quick start: Windows PowerShell, no Docker

Prerequisites: Node.js 24 LTS with npm, Python 3.14 recommended (also tested here
with Python 3.15), and Git if you want version control. Do not use the unrelated
parent workspace's Python dependencies.

Open PowerShell in this folder:

```powershell
cd D:\Code\Python\Projects\Portfolio
python -m venv backend\.venv
.\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements-lock.txt
.\backend\.venv\Scripts\python.exe -m pip install --no-deps -e backend
Copy-Item backend\.env.example backend\.env
cd frontend
npm.cmd ci
cd ..
.\backend\.venv\Scripts\python.exe scripts\dev.py
```

Open **http://127.0.0.1:5173**. API documentation:
**http://127.0.0.1:8000/docs**.

The launcher applies migrations, starts both services, and stops them when you
press **Ctrl+C**. It binds only to your machine. Frontend code edits reload
automatically; restart the launcher after backend code changes.

`npm.cmd` avoids PowerShell's `npm.ps1` execution-policy error. You do not need to
activate the virtual environment or change your computer's execution policy.
Once dependencies are installed, this is the only command needed to start:

```powershell
.\backend\.venv\Scripts\python.exe scripts\dev.py
```

The launcher also works from the parent workspace with any activated environment:

```powershell
cd D:\Code\Python
python .\Projects\Portfolio\scripts\dev.py
```

It automatically selects `Portfolio/backend/.venv` so the parent workspace's
packages cannot be used accidentally. Add `--check` to verify the setup and apply
migrations without starting the servers.

Optional PowerShell wrapper:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\start.ps1
```

This bypass applies only to that process.

### Linux / macOS equivalent

```bash
python3 -m venv backend/.venv
backend/.venv/bin/python -m pip install -r backend/requirements-lock.txt
backend/.venv/bin/python -m pip install --no-deps -e backend
cp backend/.env.example backend/.env
cd frontend
npm ci
cd ..
backend/.venv/bin/python scripts/dev.py
```

### Separate terminals instead

From `backend/`:

```powershell
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --no-proxy-headers --no-access-log
```

From `frontend/`: `npm.cmd run dev`.

## Add or remove phone numbers in About

Open `frontend/src/data/portfolio.json`. Find `contact.phoneNumbers`.

To show a number:

```json
"phoneNumbers": [
  { "label": "Work", "number": "+91 YOUR_NUMBER" }
]
```

Replace `+91 YOUR_NUMBER` with the real number. Add another object for a second
number. To remove all phone details, use `"phoneNumbers": []`.

Set `"email": "your-approved-address@example.com"` only if you want a public email
link. Set it to `""` to hide it. LinkedIn and GitHub work the same way.
These are source edits, not a public admin form, so visitors cannot change them.

Regenerate the public resume after editing content:

```powershell
python scripts\generate_resume.py
```

The download uses the same approved contact settings, including any phone numbers
you add. It does not distribute your original private document.

## PostgreSQL with Docker

Start Docker Desktop's engine first. Copy the root example:

```powershell
Copy-Item .env.example .env
python -c "import secrets; print(secrets.token_hex(32))"
```

Generate two independent random hex strings and paste them into `.env` as
`POSTGRES_PASSWORD` and `RATE_LIMIT_SECRET`. Never commit `.env`.

```powershell
docker compose up --build
```

Open **http://localhost:8080**. Compose waits for PostgreSQL, runs migrations once,
then starts the API and frontend. PostgreSQL data survives container restarts.
Use `docker compose down` to stop. Adding `-v` deletes database volumes; do not
use it when you need the messages.

To run React/Python locally but PostgreSQL in Docker:

```powershell
docker compose up -d db
```

Set `backend/.env` to
`DATABASE_URL=postgresql+psycopg://portfolio:YOUR_HEX_PASSWORD@127.0.0.1:5432/portfolio`,
then run the normal launcher.

## Environment variables

| File / setting | Purpose |
| --- | --- |
| Root `.env` | Docker Compose configuration only |
| `backend/.env` | Local API configuration, read from `backend/` |
| `DATABASE_URL` | SQLite locally or PostgreSQL with psycopg |
| `ENVIRONMENT` | `development`, `test`, or `production` |
| `ALLOWED_ORIGINS` | JSON list of exact permitted browser origins |
| `RATE_LIMIT_SECRET` | Random HMAC secret; production requires 32+ characters |
| `CONTACT_LIMIT` | Accepted attempts per network/window; default 5 |
| `RATE_WINDOW_SECONDS` | Default 900 seconds / 15 minutes |
| `MAX_REQUEST_BYTES` | Default 32 KiB, including chunked bodies |
| `MESSAGE_RETENTION_DAYS` | Default 90; run the purge command regularly |
| `VITE_API_BASE_URL` | Optional separate API origin; empty uses same-origin proxy |
| `SITE_URL` | Production build origin for SEO, e.g. `https://your-domain.example` |

`SITE_URL` must be a process environment variable during `npm run build`; the
standalone SEO script does not automatically read a Vite `.env` file. No real
domain has been invented. Builds without it produce `noindex` metadata and a
disallowing `robots.txt`, and omit canonical/sitemap URLs.

## API

| Method and path | Purpose |
| --- | --- |
| `GET /health` | Process liveness |
| `GET /health/ready` | Database and schema readiness |
| `POST /api/contact` | Validate and store a private message |
| `GET /docs` | Interactive OpenAPI docs, development only |

Example contact JSON:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "subject": "QA engineering opportunity",
  "message": "I would like to discuss an automation engineering role.",
  "website": ""
}
```

Responses: `201` saved (or silently discarded honeypot); `422` invalid input;
`413` body too large; `429` rate limited; `503` storage unavailable.
The server never exposes stored messages or echoes private input in errors.

## Read and delete contact messages

From `backend/`, use the same database environment as the server:

```powershell
.\.venv\Scripts\python.exe -m app.manage list
.\.venv\Scripts\python.exe -m app.manage read 1
.\.venv\Scripts\python.exe -m app.manage delete 1
.\.venv\Scripts\python.exe -m app.manage purge
```

With Compose, replace the Python prefix with `docker compose exec api python`
and run from the project root. Schedule `purge` daily before going public.
Backups may retain copies longer; see [deployment notes](docs/DEPLOYMENT.md).

## Tests and build

Backend:

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -q
cd ..
```

Frontend:

```powershell
cd frontend
npm.cmd test
npm.cmd run build
cd ..
```

Browser tests with installed Microsoft Edge:

```powershell
$env:PLAYWRIGHT_CHANNEL = "msedge"
.\backend\.venv\Scripts\python.exe scripts\test_e2e.py
Remove-Item Env:PLAYWRIGHT_CHANNEL
```

Or install Playwright Chromium once:

```powershell
.\backend\.venv\Scripts\python.exe -m playwright install chromium
.\backend\.venv\Scripts\python.exe scripts\test_e2e.py
```

The runner starts temporary services on ports 8765/8766, uses a disposable SQLite
database, captures previews under `docs/images/`, and shuts everything down.
No test messages are written to your real inbox.

To test against PostgreSQL, set `TEST_DATABASE_URL` to a **dedicated disposable
database** before running backend tests. Tests create/drop tables there. CI
includes PostgreSQL migration checks and a concurrent rate-limit test.
See [verification results](docs/VERIFICATION.md) for what was actually run locally.

## Deployment and maintenance

See [deployment instructions](docs/DEPLOYMENT.md), [design decisions](docs/DESIGN.md)
and [beginner's guide](docs/BEGINNER_GUIDE.md).

The CI workflow assumes this folder is the GitHub repository root. If you keep it
inside the parent `Personal-Space` repository, GitHub will not discover a nested
`.github/` directory. Move the workflow to the repository root and prefix its paths
with `Projects/Portfolio/`, or make this project its own repository. No remote
repository has been created or changed.

## Troubleshooting

- **`npm.ps1 cannot be loaded`:** use `npm.cmd`.
- **Missing Alembic/backend packages:** the launcher uses `backend/.venv`, even
  when another environment is activated. Install the backend requirements there
  using the quick-start commands; do not install them into the parent workspace.
- **Port already in use:** stop the old launcher with Ctrl+C or use the existing
  running site. The launchers refuse to overwrite other processes.
- **Contact service unavailable:** start the backend, check `/health/ready`, apply
  migrations and confirm `DATABASE_URL`. Input stays in the form after a failure.
- **Too many messages:** wait 15 minutes; use the isolated E2E runner for tests.
- **`no such table`:** run `python -m alembic upgrade head` from `backend/`.
- **Docker cannot connect:** start Docker Desktop and wait for its engine.
- **Docker subnet conflict:** change the Compose subnet/frontend IP and the
  matching `--forwarded-allow-ips` value together.
- **Browser executable missing:** install Chromium or set `PLAYWRIGHT_CHANNEL`.
- **Changed contact details missing in download:** rerun the resume generator.
- **An API schema change:** update the backend Pydantic schema, frontend type and
  validation, then run backend/frontend/browser tests.

No analytics, third-party fonts or externally fetched images are required. Public
claims reflect the supplied resume; metrics have not been independently audited.
No Lighthouse score, certification, hosting success or live PostgreSQL verification
is claimed without a corresponding check.
