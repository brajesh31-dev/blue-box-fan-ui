# Court Positions

![Original unofficial Court Positions illustration](assets/court-positions.webp)

Choose a model player and move their marker among nine labeled court cells; prevent marker overlap.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Taiki begins cell1 and Kyo cell9. Selected player may move to open cell or own cell; overlap rejected. Swap exchanges positions.

## Actual state boundary

Selected player may move to their own position (no change) or an open cell. Occupied other cell rejected; Swap explicitly exchanges both positions. A prior overlap rejection status can persist after accepted move or reset. Nine buttons are rebuilt, so focus may change. Named data held source-only; no actual coaching or positioning service.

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

Open `court-positions/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./court-positions --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-court-positions-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Exact source JS embeds named franchise identities in its position model and swap paths. Held from v0.1.1 original-code-only preview. Existing illustrated source and historical v0.1.0 artifacts remain unchanged. No new v0.1.1 installation command for this held chapter. Preserve source identities and artwork without rewriting to evade the hold; public npm submission remains deferred.
