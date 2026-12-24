# Photo Layout

![Original unofficial Photo Layout illustration](assets/photo-layout.webp)

Create a fictional club photo-card layout with a live border, caption and actual SVG export referencing no external artwork.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Plain caption text and predefined color update the SVG frame. The vector contains geometric design without external photo artwork.

## Worked practice

Set caption Gym friends and Lilac, observe text Gym friends and border fill #76557b. Download includes caption.

The independently executable example applies this sample from a fresh document:

1. Value `#text` with value `Gym friends`.
2. Value `#color` with value `#76557b`.

Expected output: **Gym friends** from `#caption`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native text/select labels and visible caption, no dependency on externally fetched image.

Local photo-layout.svg, no personal photo upload or transmission. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `photo-layout/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./photo-layout --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-photo-layout-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-photo-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
