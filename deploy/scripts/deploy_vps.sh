#!/usr/bin/env bash
set -euo pipefail

APP_NAME="kitchen-command-center"
IMAGE_NAME="${APP_NAME}:latest"
CONTAINER_NAME="${APP_NAME}"
HOST_PORT="${HOST_PORT:-80}"

echo "Building image ${IMAGE_NAME}..."
docker build -t "${IMAGE_NAME}" .

echo "Stopping old container if exists..."
docker rm -f "${CONTAINER_NAME}" >/dev/null 2>&1 || true

echo "Starting new container on port ${HOST_PORT}..."
docker run -d \
  --name "${CONTAINER_NAME}" \
  --restart unless-stopped \
  -p "${HOST_PORT}:80" \
  "${IMAGE_NAME}"

echo "Deployment complete."
echo "If your VPS has a domain set up, open: http://<your-domain-or-server-ip>/"
