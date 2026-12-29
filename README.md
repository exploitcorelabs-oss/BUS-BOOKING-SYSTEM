# BUS-BOOKING-SYSTEM

SafariPass is a Next.js application that can be run locally for development or
as a Docker Compose production service.

## Prerequisites

- Git
- Node.js 22 and npm for local development
- Docker Desktop (local PC) or Docker Engine with Docker Compose v2 (server)

## Get the latest updates

Run these commands from the repository directory before starting or updating
the system:

```bash
git fetch origin
git pull --ff-only origin main
```

If you are intentionally working on a different branch, replace `main` with
that branch name. Commit or stash local changes before pulling if Git reports
that they would be overwritten.

For an existing Docker deployment, the repository's update script pulls the
latest `main` branch, rebuilds the production image, replaces the running
container, and removes unused images:

```bash
chmod +x scripts/*.sh
./scripts/update.sh
```

On Windows, run the equivalent commands in PowerShell or Git Bash:

```powershell
git fetch origin
git pull --ff-only origin main
docker compose build --pull
docker compose up -d --remove-orphans
```

## Run locally on a PC

### Development mode

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Next.js reloads automatically when source files
change.

### Production-like Docker mode

Docker Desktop must be running. From the repository root:

```powershell
docker compose build --pull
docker compose up -d
docker compose ps
```

Open `http://127.0.0.1:3000`. Check the application health endpoint:

```powershell
curl.exe -f http://127.0.0.1:3000/api/health
```

Stop the local Docker system with:

```powershell
docker compose down
```

## Run on a production server

The server setup uses Docker Compose, persists application data in Docker
volumes, and starts the container with an automatic restart policy.

### Initial server setup

1. Install Docker Engine and Docker Compose v2 on Ubuntu 22.04 or newer.
2. Clone the repository and enter it:

   ```bash
   git clone https://github.com/exploitcorelabs-oss/BUS-BOOKING-SYSTEM.git
   cd BUS-BOOKING-SYSTEM
   ```

3. Create an environment file:

   ```bash
   nano .env
   ```

   Add only the settings required by the deployment, for example:

   ```dotenv
   WEB_BIND_ADDRESS=127.0.0.1
   WEB_PORT=3000
   BACKEND_API_URL=https://your-backend.example.com
   BACKEND_API_TOKEN=replace-with-a-server-side-secret
   ```

   `WEB_BIND_ADDRESS=127.0.0.1` is recommended when a reverse proxy (such as
   Nginx or Caddy) provides public access. Change it to `0.0.0.0` only when
   direct public binding is intentional. Never expose `BACKEND_API_TOKEN`
   through a `NEXT_PUBLIC_*` variable.

4. Make the maintenance scripts executable and deploy:

   ```bash
   chmod +x scripts/*.sh
   ./scripts/deploy.sh
   ```

   The deploy script builds the image and starts the container. Verify it:

   ```bash
   ./scripts/status.sh
   curl -f http://127.0.0.1:3000/api/health
   ```

### Apply server updates

Back up persistent data before applying application updates, then run:

```bash
cd /path/to/BUS-BOOKING-SYSTEM
./scripts/backup.sh
./scripts/update.sh
curl -f http://127.0.0.1:3000/api/health
./scripts/logs.sh 200
```

The update script uses a fast-forward-only pull, so it will stop rather than
silently merge unrelated local changes. Resolve local branch changes before
retrying.

### Server maintenance

```bash
./scripts/status.sh
./scripts/logs.sh 200
./scripts/start.sh
./scripts/stop.sh
```

For public internet access, configure DNS and HTTPS at a reverse proxy and open
only the proxy ports (normally 80 and 443) in the server firewall. See
`DOCKER_DEPLOYMENT.md` for backup, restore, and detailed Docker deployment
information.
