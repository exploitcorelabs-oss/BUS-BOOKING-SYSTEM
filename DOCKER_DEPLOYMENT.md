# Docker deployment

## Architecture

SafariPass is a Next.js 16 full-stack application. The `web` container serves both the UI and App Router API handlers. The repository currently has no separate backend process, database/ORM, Redis, or background worker. Route and bus configuration are stored in the persistent `cache/` directory; the application adapter can connect to an existing backend through `BACKEND_API_URL`.

No database or Redis service is added because the repository does not currently require or define one. Do not assume a PostgreSQL/MySQL service is available.

## Prerequisites

- Ubuntu 22.04+ VPS or Docker Desktop
- Docker Engine with Docker Compose v2
- 1 GB RAM minimum
- DNS/reverse proxy if public internet access is required

This task does not configure DNS or TLS.

## Environment

Copy `.env.example` to `.env` and set private values:

```bash
cp .env.example .env
chmod 600 .env
```

`BACKEND_API_URL` and `BACKEND_API_TOKEN` are server-only variables. Never put secrets in `NEXT_PUBLIC_*` variables. `WEB_BIND_ADDRESS=127.0.0.1` is recommended when a reverse proxy is used.

## Local Docker setup

```bash
docker compose build
docker compose up -d
curl -f http://127.0.0.1:3000/api/health
docker compose logs web
```

## VPS deployment

Prepare the VPS, clone the application, configure `.env`, then:

```bash
chmod +x scripts/*.sh
./scripts/deploy.sh
```

Open only the required port. The Compose file binds to `127.0.0.1` by default.

## Persistent data

Docker named volumes persist `/app/cache` and `/app/uploads`. The application creates the cache files lazily. Upload and generated-ticket storage should use `/app/uploads`.

## Backups

Create a backup:

```bash
./scripts/backup.sh
```

Backups are written to `backups/` and contain both cache and upload data. Copy backups off the VPS securely.

Restore:

```bash
./scripts/restore.sh backups/safaripass-YYYYMMDDTHHMMSSZ.tar.gz
```

Stop writes and take application-consistent backups before restore. Test restores on a staging host.

## Maintenance

```bash
./scripts/status.sh
./scripts/logs.sh 200
./scripts/update.sh
./scripts/stop.sh
./scripts/start.sh
```

Update procedure:

1. Back up persistent data.
2. Pull and build the new image.
3. Start the replacement container.
4. Verify `/api/health`.
5. Inspect logs and test route, booking, and parcel flows.
6. Roll back to the previous image and restore data only if necessary.

## Troubleshooting

```bash
docker compose ps
docker compose logs --tail=200 web
docker compose exec web wget -qO- http://127.0.0.1:3000/api/health
df -h
free -h
docker stats --no-stream
```

If the health check fails, inspect logs before restarting. If named volumes contain incompatible data, do not delete them; restore from a tested backup.
