#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
  cp .env.example .env
  sed -i "s/^POSTGRES_PASSWORD=.*/POSTGRES_PASSWORD=$(openssl rand -hex 16)/" .env
  chmod 600 .env
  echo "Created .env with a random password."
fi
set -a; source .env; set +a

if docker container inspect ewc-db >/dev/null 2>&1; then
  docker start ewc-db >/dev/null
else
  docker run -d --name ewc-db --env-file .env \
    -p "127.0.0.1:${POSTGRES_PORT}:5432" \
    -v ewc-pgdata:/var/lib/postgresql/data \
    -v "$PWD/database/init:/docker-entrypoint-initdb.d:ro" \
    postgres:17 >/dev/null
fi

for _ in $(seq 1 60); do
  if docker exec ewc-db pg_isready -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" >/dev/null 2>&1; then
    echo "Database is ready."; exit 0
  fi
  sleep 2
done
echo "Database did not start. Run: docker logs ewc-db" >&2
exit 1
