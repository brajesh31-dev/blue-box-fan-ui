# Attendance Sheet

![Original unofficial Attendance Sheet illustration](assets/attendance-sheet.webp)

Cycle each fictional club member between unmarked, present and absent, with totals and a CSV export.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

## Worked practice

Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

The independently executable example applies this sample from a fresh document:

1. Named `Taiki · Unmarked`.
2. Named `Taiki · Present`.

Expected output: **0 present · 1 absent** from `#tally`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Each button includes current name/state; counts are text. Inspect keyboard focus after dynamic redraw.

Local attendance.csv contains fictional names only; do not use actual student information. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `attendance-sheet/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./attendance-sheet --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-attendance-sheet-0.1.0.tgz --ignore-scripts
```

The historical illustrated v0.1.0 source and registry records remain unchanged. This component is held from the proposed separately reviewed v0.1.1 code-only release because franchise character names are in the original runtime itself. Removing raster illustrations alone does not resolve that boundary. No new registry command is offered; public npm submissions remain deferred.
