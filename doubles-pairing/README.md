# Doubles Pairing

![Original unofficial Doubles Pairing illustration](assets/doubles-pairing.webp)

Create two-person pairs from a fictional roster without duplicate player assignment.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

## Worked practice

Use default two names to create 1 PAIRS; available options drop from six to four. Release 1 restores six. Select same player and inspect rejection.

The independently executable example applies this sample from a fresh document:

1. Click `#pair`.

Expected output: **1 PAIRS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native selects use visible names, pair control disables below two available; release is labeled by pair order.

Fictional roster only; no personal data or actual participant assignment. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `doubles-pairing/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./doubles-pairing --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-doubles-pairing-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-doubles-pairing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
