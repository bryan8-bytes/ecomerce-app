#!/usr/bin/env bash
set -euo pipefail

HOT_FILE="public/hot"
HOT_URL="http://127.0.0.1:5173"

# Write hot file so Laravel detects HMR
printf '%s' "$HOT_URL" > "$HOT_FILE"

# Ensure hot file is removed on exit
cleanup() {
  rm -f "$HOT_FILE"
}
trap cleanup EXIT

# Start Vite with host and port binding
npx vite --host 127.0.0.1 --port 5173
