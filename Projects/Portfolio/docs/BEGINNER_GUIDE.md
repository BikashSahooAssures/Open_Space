# A beginner's guide to this project

## Start with these five files

1. `frontend/src/data/portfolio.json`: what the site says.
2. `frontend/src/App.tsx`: which sections appear, in what order.
3. `frontend/src/sections/About.tsx`: a small example of displaying data.
4. `frontend/src/styles/index.css`: how the site looks at different widths.
5. `backend/app/main.py`: where the Python API starts.

A **component** is a function that returns a piece of the page. A **prop** is an
input passed to a component. A **hook** manages state or browser behavior.
TypeScript **interfaces** describe the shape of data and catch mistakes at build
time. JSON stores content, not executable logic.

## Follow one real request

When someone submits the contact form:

1. `sections/Contact.tsx` checks the fields and shows “Sending…”.
2. `services/api.ts` sends JSON to `/api/contact`.
3. In development Vite proxies that path to Python on port 8000.
4. `schemas/contact.py` validates the request again on the server. Browser-only
   validation is insufficient because a request can bypass the page.
5. `api/routes.py` calls the rate-limit and storage services.
6. `services/contact.py` uses a SQLAlchemy session to save the message.
7. The API returns success only after committing the database transaction.
8. React shows success and clears the form. On failure it preserves the input.

**PostgreSQL** is the production database server. **SQLite** is a local database
stored in one file. **SQLAlchemy** maps Python objects to database rows.
**Alembic** records schema changes so another developer can reproduce them.

## Common edits

| I want to… | Edit |
| --- | --- |
| Change biography, skills or experience | `frontend/src/data/portfolio.json` |
| Add/remove homepage tool logos | `frontend/src/data/tools.ts`; see `docs/LOGOS.md` |
| Add/remove About phone numbers | `contact.phoneNumbers` in that JSON |
| Add a GitHub URL | `contact.github`; empty string hides the link |
| Change project details | The `projects` array |
| Update the public resume | JSON, then `python scripts/generate_resume.py` |
| Change mint to another accent | `--accent` in both theme token blocks |
| Adjust mobile spacing | Media queries near the bottom of `styles/index.css` |
| Change section order | `App.tsx` |
| Replace the example automation folder tree | `frontend/src/data/frameworkStructure.ts` |
| Change form fields | Contact component, frontend type and backend schema |
| Read messages | `python -m app.manage list` from `backend/` |
| Add a database column | Model, then a new Alembic migration |

## Adding a project

Copy one object in `projects` and give it a unique `slug` and `number`. Change its
title, dates and case-study text to verified work. The grid automatically displays
it. Project cards display the context, contribution, verification and outcome
directly, without images. Empty `github` and `demo` values hide those actions.

Do not turn a planned side project into a claimed completed employer project.
The existing diagrams are illustrative, not screenshots of client software.

## Adding a section

1. Create `frontend/src/sections/NewSection.tsx`.
2. Use `SectionHeading` to keep heading styling consistent.
3. Give the outer `<section>` a unique ID.
4. Import it into `App.tsx` and add it in the desired order.
5. Add a navigation link only if it helps visitors.
6. Check keyboard access and small screens.

## Changing the database

After editing `backend/app/models/contact.py`, run from `backend/`:

```powershell
.\.venv\Scripts\python.exe -m alembic revision --autogenerate -m "Describe the schema change"
```

Read the generated migration before applying it. Then:

```powershell
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m pytest -q
```

Some SQLite alterations need Alembic batch mode. Develop real production
migrations against PostgreSQL and review the downgrade/data-loss implications.
Do not edit an old migration after it has been applied to a shared database.

## What not to edit

- `node_modules/`: npm-managed dependencies.
- `.venv/`: Python-managed dependencies.
- `frontend/dist/`: compiled output, replaced on each build.
- `portfolio.db`: use the app or migrations, not a text editor.
- Lockfiles by hand: regenerate them with the package manager.

Keep your real `.env`, inbox, private resume and credentials out of Git.

## A sensible extension order

First update content. Then adjust styling. After you understand the request flow,
add a small feature with a clear purpose. Email notifications could be added to
the backend with a provider and secret; they are deliberately not simulated here.
An admin dashboard would require authentication and authorization, so use the
local inbox command until there is a real need for one.
