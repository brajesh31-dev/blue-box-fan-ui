# Locker Label

![Original unofficial Locker Label illustration](assets/locker-label.webp)

Personalize and export a printable vector locker label with club, initials and number.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG.

## Worked practice

Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

The independently executable example applies this sample from a fresh document:

1. Value `#name` with value `CH`.
2. Value `#num` with value `8`.

Expected output: **008** from `#number`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native labels and number limits; text remains visible in vector irrespective of color; no reliance on color alone.

Explicit local locker.svg, no real locker assignment or external artwork. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `locker-label/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./locker-label --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-locker-label-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-locker-label@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
