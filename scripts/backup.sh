#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p backups
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
docker compose exec -T web tar -czf - -C /app cache uploads > "backups/safaripass-${stamp}.tar.gz"
echo "Backup created: backups/safaripass-${stamp}.tar.gz"
