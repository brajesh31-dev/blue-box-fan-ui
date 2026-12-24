# Gym Allocation

![Original unofficial Gym Allocation illustration](assets/gym-allocation.webp)

Allocate two model clubs across six court blocks with a limited block allowance and release blocks by clicking.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Six blocks start empty; selected club can occupy at most three of six. Clicking occupied block releases it regardless of current club selection.

## Worked practice

Allocate first three blocks to default Badminton, attempt Block4 (limit message), then release Block1 to yield 2/6 USED.

The independently executable example applies this sample from a fresh document:

1. Named `Block 1 Open`.
2. Named `Block 2 Open`.
3. Named `Block 3 Open`.
4. Named `Block 4 Open`.
5. Named `Block 1 Badminton`.

Expected output: **2/6 USED** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Each native button accessible name states block and club/Open; read textual limit and available count.

Fictional court blocks; no actual booking, venue operation or safety assessment. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `gym-allocation/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./gym-allocation --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-gym-allocation-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-gym-allocation@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
