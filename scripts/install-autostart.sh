#!/bin/sh
set -eu

APP_DIR="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
AUTOSTART_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/autostart"
AUTOSTART_FILE="$AUTOSTART_DIR/wohnzimmer-launcher.desktop"

mkdir -p "$AUTOSTART_DIR"
cat > "$AUTOSTART_FILE" <<EOF
[Desktop Entry]
Type=Application
Name=Wohnzimmer TV Launcher
Comment=Startet den TV Launcher im Kioskmodus
Exec=/bin/sh "$APP_DIR/scripts/start-kiosk.sh"
Terminal=false
X-GNOME-Autostart-enabled=true
EOF

printf 'Autostart installed: %s\n' "$AUTOSTART_FILE"
