#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
if [ $# -ne 1 ] || [ ! -f "$1" ]; then echo "Usage: $0 <backup.tar.gz>" >&2; exit 1; fi
echo "This restores /app/cache and /app/uploads. Existing container data will be overwritten." >&2
docker compose exec -T web tar -xzf - -C /app < "$1"
docker compose restart web
