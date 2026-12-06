# Wohnzimmer TV Launcher

Ein einfacher, fernbedienungsfreundlicher Startbildschirm für einen Raspberry Pi am HDMI-Eingang eines Fernsehers. Die YouTube-Kachel öffnet die offizielle YouTube-Website in Chromium.

## Voraussetzungen

- Raspberry Pi mit Raspberry Pi OS und grafischer Desktop-Sitzung
- Fernseher mit HDMI-Eingang
- Netzwerkverbindung
- Chromium und Python 3
- USB-Tastatur zur Navigation, falls die TV-Fernbedienung keine Tasten an den Pi weitergibt

Ein USB-Anschluss am Fernseher startet üblicherweise keine eigenständige App. Der Raspberry Pi wird per HDMI verbunden und benötigt eine eigene Stromversorgung. Ein Arduino eignet sich nicht für die Wiedergabe von Streaming-Websites.

## Start

Im Projektverzeichnis auf dem Pi:

```sh
sudo apt update
sudo apt install chromium python3
chmod +x scripts/start-kiosk.sh
./scripts/start-kiosk.sh
```

Das Skript startet einen nur lokal erreichbaren Webserver und öffnet die Startseite im Chromium-Kioskmodus. Mit `Ctrl+C` kann der Kiosk beendet werden.

Für den automatischen Start nach der Anmeldung am Raspberry-Pi-Desktop:

```sh
chmod +x scripts/install-autostart.sh
./scripts/install-autostart.sh
```

Die Autostart-Verknüpfung liegt unter `~/.config/autostart/wohnzimmer-launcher.desktop`. Zum Deaktivieren diese Datei entfernen.

## Bedienung

- Pfeiltasten: zwischen Apps navigieren
- Enter: ausgewählte App öffnen
- Alt+Pfeil links: im Chromium-Browser zurück zur Startseite
- TV-Fernbedienung: Zurück-Taste, falls sie vom System an Chromium weitergereicht wird

Eine HDMI-CEC-Fernbedienung funktioniert nur, wenn Fernseher, Pi, Betriebssystem und Eingabeweiterleitung zusammenspielen. Die Tastatur ist der verlässliche Fallback.

## Grenzen

- YouTube wird über die offizielle Website verwendet; Netzwerk- und Wiedergabekompatibilität hängen von Pi-Modell, Betriebssystem und Chromium ab.
- Prime Video ist nicht integriert. Geschützte Streamingdienste benötigen ihre offiziellen Apps und Plattformfreigaben.
- Das Projekt enthält keine DRM-Umgehung und lädt keine Videos herunter.

## Tests

Auf einem Rechner mit Python 3:

```sh
python -m unittest discover -s tests
```
