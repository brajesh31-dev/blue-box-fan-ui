# Tournament Tree

![Original unofficial Tournament Tree illustration](assets/tournament-tree.webp)

Choose semifinal winners and then the fictional final champion; resetting a semifinal invalidates its downstream result.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two semifinal choices unlock final choices. A change to either semifinal invalidates the old final champion; selecting same winner keeps it.

## Worked practice

Choose Taiki and Kyo, then Final Taiki to show CHAMPION Taiki. Change first semifinal to Riku to reopen bracket.

The independently executable example applies this sample from a fresh document:

1. Named `Taiki`.
2. Named `Kyo`.
3. Named `Final Taiki`.

Expected output: **CHAMPION Taiki** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Buttons expose aria-pressed and readable semifinal/final labels; final choices absent until both semis selected.

Fictional bracket and roster only, no predictions or betting. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `tournament-tree/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./tournament-tree --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-tournament-tree-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-tournament-tree@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
