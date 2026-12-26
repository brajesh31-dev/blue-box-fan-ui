# Line Call

![Original unofficial Line Call illustration](assets/line-call.webp)

Plot a fictional shuttle on a simplified court and classify the landing against the marked rectangle, including the line.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Range values set a dot coordinate; the sample rectangle includes x45–255 and y30–210 inclusive. The on-line button sets 45,120, which is IN.

## Actual state boundary

The simplified model uses inclusive coordinate rectangle x45..255 and y30..210, not actual court dimensions, camera data or judgment. Each range updates dot cx/cy immediately. Place on line fixes x45/y120 and IN; the summary is the coordinate pair, while #call is actual classification. No ball tracking or export.

## Worked practice

Move x to 20 to show OUT, then Place on line to show IN. The marker x coordinate is 45 and y120.

The independently executable example applies this sample from a fresh document:

1. Value `#x` with value `20`.
2. Click `#line`.

Expected output: **IN** from `#call`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native ranges and explicit IN/OUT text complement the model SVG; adjust each range with keyboard.

Decorative geometric classification only, not real line judging or coaching. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `line-call/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./line-call --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-line-call-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, package metadata and original-software notices. It omits HTML, source illustrations, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized markup; declarations describe native selectors, not runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, use this conditional coordinate:

```sh
npm install @brajesh31-dev/bluebox-line-call@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of current v0.1.1 availability. Public npm submission is deferred.
