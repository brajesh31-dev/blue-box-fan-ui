# Shot Chart

![Original unofficial Shot Chart illustration](assets/shot-chart.webp)

Plot fictional made and missed basketball attempts into court zones; calculate zone totals and export the attempt data.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt.

## Actual state boundary

Each zone button records a selected Made/Missed attempt, counter rendered made/total while aria-label is only zone name (accessible name may not include visible count). Aggregate rate has one decimal only when attempts exist; empty displays 0/0 made. Undo pops latest attempt; no clear action. Local shot-chart.json contains all ordered {zone,kind} objects, not aggregate stats; no actual athlete tracking.

## Worked practice

Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

The independently executable example applies this sample from a fresh document:

1. Named `Paint`.
2. Value `#kind` with value `Missed`.
3. Named `Paint`.

Expected output: **1/2 made · 50.0%** from `#rate`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Zone buttons have stable accessible names and text counts; type selector and undo are native.

Explicit local shot-chart.json, no real performance evaluation or coaching. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `shot-chart/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./shot-chart --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-shot-chart-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, package metadata and original-software notices. It omits HTML, source illustrations, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized markup; declarations describe native selectors, not runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, use this conditional coordinate:

```sh
npm install @brajesh31-dev/bluebox-shot-chart@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of current v0.1.1 availability. Public npm submission is deferred.
