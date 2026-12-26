# Serve Draw

![Original unofficial Serve Draw illustration](assets/serve-draw.webp)

Arrange a fair coin draw for fictional starting sides, keeping a reversible draw log.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

A local byte from crypto.getRandomValues modulo two selects Home or Away; history stores drawn side. The outcome is intentionally nondeterministic; initial coin displays question mark.

## Actual state boundary

The local cryptographic random-byte parity mapping has two possible sides; both values are valid, and consecutive draws may repeat. Do not assert a particular side or promise independent audited fairness for real decisions. Undo pops the last result, Clear loses all history; no stake, bet, official draw or external action.

## Worked practice

Draw once to observe one entry, undo returns zero and question mark. A fixture checks count, not a chosen random side.

The independently executable example applies this sample from a fresh document:

1. Click `#draw`.

Expected output: **1 DRAWS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Use native Draw/Undo/Clear; latest outcome and history are readable text; undo disables when empty.

No gambling, stakes, bet, external service or real assignment. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `serve-draw/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./serve-draw --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-serve-draw-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, package metadata and original-software notices. It omits HTML, source illustrations, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized markup; declarations describe native selectors, not runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, use this conditional coordinate:

```sh
npm install @brajesh31-dev/bluebox-serve-draw@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of current v0.1.1 availability. Public npm submission is deferred.
