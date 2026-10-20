# Deployment and operations

This project is prepared for local execution and future deployment. It has not
been published. Confirm contact visibility, employment dates and domain before
launching.

## Hosting options

- **One Linux host with Docker Compose:** uses the included Nginx, FastAPI and
  PostgreSQL configuration. Few moving pieces, but you own OS updates, TLS,
  backups, monitoring and recovery.
- **Static frontend + container API + managed PostgreSQL:** separate services can
  reduce database operations work. Configure HTTPS, CORS and the frontend API
  origin explicitly. Provider prices and restrictions must be checked at launch.

No particular provider, free tier or price is assumed.

## Production configuration

1. Generate distinct secrets for PostgreSQL and rate limiting. Use the hosting
   provider's secret storage, not Git. Use a least-privilege database account.
2. Set `ENVIRONMENT=production`, a `postgresql+psycopg://` database URL and explicit
   HTTPS `ALLOWED_ORIGINS`. For remote PostgreSQL require TLS, e.g.
   `?sslmode=verify-full&sslrootcert=/path/to/provider-ca.pem`, per your provider.
3. Set `SITE_URL` to your real HTTPS origin before the frontend build.
4. Apply `alembic upgrade head` as a one-time release step before starting new API
   workers. Do not run concurrent migration processes in every replica.
5. Build the frontend with `npm ci` and `npm run build`.
6. Serve `frontend/dist` through Nginx or a static host. The included Nginx
   configuration proxies `/api/` to FastAPI.
7. Terminate HTTPS at a trusted reverse proxy. Redirect HTTP to HTTPS there;
   enable HSTS once TLS is confirmed for the full domain.
8. Configure daily inbox retention cleanup, backups and `/health/ready` monitoring.

PowerShell build with a real domain:

```powershell
$env:SITE_URL = "https://YOUR_ACTUAL_DOMAIN"
cd frontend
npm.cmd run build
```

For split hosting also set `VITE_API_BASE_URL` before building. Adjust Nginx's CSP
`connect-src` to permit that HTTPS API origin if using this Nginx template.

## Network and forwarding trust

Compose binds the frontend and optional database port to localhost. Put your TLS
proxy in front of localhost:8080 on the host; do not expose PostgreSQL to the
internet. The API has no host port mapping.

The Compose Nginx container has the fixed private address `172.30.0.10`. It
overwrites `X-Forwarded-For`; Uvicorn trusts only that address. Standalone local
launchers disable proxy-header trust. Never use `--forwarded-allow-ips "*"`.

If another proxy sits before Nginx, Nginx will initially see that proxy's address.
Configure `set_real_ip_from` for that **specific trusted proxy only** and
`real_ip_header` according to your host, or adapt forwarding at the trusted edge.
Otherwise legitimate visitors may share one rate-limit bucket. Do not trust
arbitrary client-supplied forwarding headers.

The included limiter allows 5 attempts per 15-minute fixed window. A visitor may
send up to 10 attempts across a window boundary. It is a practical baseline, not
an anti-bot service; add edge limits or CAPTCHA if real traffic requires them.

## Schema and persistence

`contact_messages`: primary key, sender name/email, subject, body, creation
timestamp and processing status. Length/status constraints and a timestamp index
support validation and retention.

`rate_limit_buckets`: hashed per-window identifier + start time as a composite key,
with an atomic attempt counter. PostgreSQL `ON CONFLICT` makes counting shared
and safe across API workers. Raw network addresses are not persisted.

Public content is reviewed and versioned as JSON. No profile seed is needed because
public facts are not duplicated in PostgreSQL. There is no admin login or public
inbox endpoint. The operator uses authenticated host/container access and the CLI.

## Retention

Run daily from the project directory:

```text
docker compose exec -T api python -m app.manage purge
```

Example Linux cron entry (replace the path):

```cron
15 3 * * * cd /srv/portfolio && /usr/bin/docker compose exec -T api python -m app.manage purge
```

For local Windows use Task Scheduler with `backend\.venv\Scripts\python.exe`,
arguments `-m app.manage purge`, and **Start in** set to the backend directory.
The app does not schedule a task on your computer automatically.

Purge removes messages older than 90 days by default and old abuse counters.
Backups need their own retention policy. Delete requested messages from the live
database and ensure they expire from backup copies on the documented schedule.
Do not place backups in the served frontend directory.

## Backups and recovery

Prefer encrypted managed PostgreSQL backups or encrypted off-host snapshots.
For manual local backup without PowerShell binary-redirection corruption:

```powershell
docker compose exec db pg_dump -U portfolio -d portfolio -Fc -f /tmp/portfolio.dump
docker compose cp db:/tmp/portfolio.dump .local/portfolio.dump
```

Create `.local` first if needed. Protect the dump: it contains personal messages.
Copy it to encrypted backup storage and remove the temporary container copy.

Test recovery into a separate empty database before relying on a backup:
copy the dump into the database container and run `pg_restore` with the target
database name. Confirm schema version, row counts and message access. Never
practice destructive restore commands against the only live database.

## Logs and troubleshooting

`docker compose logs api` and `docker compose logs frontend` show service errors.
API access logs are disabled by default to avoid retaining IP addresses. Storage
errors are logged without SQL parameter values or message content. Hosting-level
logs may still exist; include them in your privacy/retention policy.

`/health` checks process liveness; `/health/ready` additionally checks connectivity
and the message table. A healthy process alone does not prove migrations ran.

## Dependency updates and CI

Frontend exact versions are in `package-lock.json`. Python tested versions are
in `requirements-lock.txt`; it currently includes testing tools for reproducible
local and CI setup. The Docker API image installs this lock for consistency.
For a smaller deployment, generate separate production/dev locks and test both.

Update dependencies deliberately, then run build, component, backend and browser
checks. Backend tests accept a dedicated `TEST_DATABASE_URL` for PostgreSQL.
The GitHub workflow has been supplied but is not claimed to have run remotely.
