# Everyday Watch Co.

## Roadmap
1. Foundation and PostgreSQL database (this phase)
2. Flask REST API: authentication, roles, products, inventory, cart, wishlist, orders, logging, health
3. Frontend: design system, animated login/register, home, catalogue, product details, watch images
4. Frontend: wishlist, cart, checkout, order history, profile, admin dashboard
5. Docker, Docker Compose, Nginx
6. GitHub Actions and Jenkins
7. Terraform and Ansible (no AWS)
8. Kubernetes, Prometheus, Grafana

## Run the database
    ./scripts/db_up.sh
    ./scripts/db_verify.sh

## Reset the database (deletes all data)
    docker rm -f ewc-db && docker volume rm ewc-pgdata

SQL files in database/init run only when the data volume is empty.
