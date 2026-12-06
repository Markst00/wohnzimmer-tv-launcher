#!/bin/sh
set -eu

APP_DIR="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
CHROMIUM="$(command -v chromium || command -v chromium-browser || true)"

if [ -z "$CHROMIUM" ]; then
  printf '%s\n' "Chromium was not found. On Raspberry Pi OS, install it with: sudo apt install chromium"
  exit 1
fi

if ! command -v python3 >/dev/null 2>&1; then
  printf '%s\n' "Python 3 was not found. On Raspberry Pi OS, install it with: sudo apt install python3"
  exit 1
fi

python3 -m http.server 8000 --bind 127.0.0.1 --directory "$APP_DIR" &
SERVER_PID=$!
cleanup() {
  kill "$SERVER_PID" 2>/dev/null || true
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

sleep 1
if ! kill -0 "$SERVER_PID" 2>/dev/null; then
  if wait "$SERVER_PID"; then
    :
  fi
  printf '%s\n' "The local web server did not start. Check whether port 8000 is already in use."
  exit 1
fi

"$CHROMIUM" \
  --kiosk \
  --no-first-run \
  --no-default-browser-check \
  --user-data-dir="${XDG_CACHE_HOME:-$HOME/.cache}/wohnzimmer-launcher/chromium" \
  http://127.0.0.1:8000/
