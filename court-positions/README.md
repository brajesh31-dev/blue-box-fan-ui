# Court Positions

![Original unofficial Court Positions illustration](assets/court-positions.webp)

Choose a model player and move their marker among nine labeled court cells; prevent marker overlap.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Taiki begins cell1 and Kyo cell9. Selected player may move to open cell or own cell; overlap rejected. Swap exchanges positions.

## Worked practice

Select default Taiki, activate Cell 5 Open, inspect fifth button text Taiki. Swap and fifth becomes Kyo; Reset restores endpoints.

The independently executable example applies this sample from a fresh document:

1. Named `Cell 5 Open`.

Expected output: **Taiki** from `#court button:nth-child(5)`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Nine actual native cell buttons use names including number and occupant; selected player via select. Inspect focus after dynamic redraw.

Decorative nine-cell model, no real positioning or coaching. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `court-positions/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./court-positions --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-court-positions-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-court-positions@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
