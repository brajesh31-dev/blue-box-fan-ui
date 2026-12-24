# Shuttle Stock

![Original unofficial Shuttle Stock illustration](assets/shuttle-stock.webp)

Manage sample shuttle stock as full tubes and loose units, with exact totals and stock limits.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Initial25 units; adding tube adds12 and can reach120 max; remove subtracts1; snapshot history restores prior count. Display full tubes floor(n/12), loose n mod12.

## Worked practice

Add tube to37; use one to36, three tubes zero loose; Undo restores37 and one loose. Reset returns25.

The independently executable example applies this sample from a fresh document:

1. Click `#tube`.
2. Click `#use`.
3. Click `#undo`.

Expected output: **37 shuttles** from `#total`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Buttons disable at empty/add cap and undo without history; text count conveys stock beyond tiny visual dots.

Local arithmetic only, no inventory purchase. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `shuttle-stock/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./shuttle-stock --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-shuttle-stock-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-shuttle-stock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
