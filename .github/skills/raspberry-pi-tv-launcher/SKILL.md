---
name: raspberry-pi-tv-launcher
description: Use when changing the Raspberry Pi TV launcher's home screen, keyboard or HDMI-CEC navigation, YouTube entry point, kiosk startup, tests, or setup documentation.
---

# Raspberry Pi TV launcher

## Workflow

1. Read the relevant app, test, and setup files before changing behavior. Keep the launcher usable with a TV remote or keyboard.
2. Keep the app lightweight and compatible with Chromium on Raspberry Pi OS. The app opens YouTube's official website; preserve that boundary and do not implement service playback or DRM workarounds.
3. When changing navigation or launcher markup, update the focused tests and check keyboard focus visibility and accessible names.
4. When changing startup requirements, controls, or supported hardware, update the matching README section.
5. Run `python -m unittest discover -s tests` and report any hardware-only checks that could not be verified on the development machine.

## Done means

- The home screen remains usable at television viewing distance and with keyboard navigation.
- YouTube opens at its official site and returning to the launcher remains possible.
- Relevant tests pass, and setup instructions match the scripts and dependencies.
