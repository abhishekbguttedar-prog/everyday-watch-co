#!/bin/bash

set -e

echo "Starting Everyday Watch Co deployment..."

echo "Checking Docker Compose configuration..."
docker compose config --quiet

echo "Building Docker images..."
docker compose build

echo "Starting application containers..."
docker compose up -d

echo "Checking container status..."
docker compose ps

echo "Deployment completed successfully!"
