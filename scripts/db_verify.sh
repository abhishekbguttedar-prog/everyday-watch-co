#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
set -a; source .env; set +a

docker exec -i ewc-db psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" <<'SQL'
\dt
SELECT c.name AS category, count(*) AS watches, sum(i.quantity) AS units
FROM products p
JOIN categories c ON c.id = p.category_id
JOIN inventory i ON i.product_id = p.id
GROUP BY c.name ORDER BY c.name;
SQL
