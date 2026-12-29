#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
if [ ! -f .env ]; then cp .env.example .env; echo "Created .env from .env.example; configure it before production use." >&2; fi
docker compose pull 2>/dev/null || true
docker compose build --pull
docker compose up -d --remove-orphans
docker compose ps
