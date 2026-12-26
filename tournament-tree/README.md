# Tournament Tree

![Original unofficial Tournament Tree illustration](assets/tournament-tree.webp)

Choose semifinal winners and then the fictional final champion; resetting a semifinal invalidates its downstream result.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two semifinal choices unlock final choices. A change to either semifinal invalidates the old final champion; selecting same winner keeps it.

## Actual state boundary

Only when both semis are chosen are final candidates rendered. Changing either choice clears prior champion; activating the same semifinal winner is a no-op and keeps champion. Reset clears both semifinals and final; no undo or bracket prediction. Named data preserved source-only.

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

Open `tournament-tree/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./tournament-tree --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-tournament-tree-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Exact source JS hardcodes named franchise semifinal identities. Held from v0.1.1 original-code-only preview. Existing illustrated source and historical v0.1.0 artifacts remain unchanged. No new v0.1.1 installation command for this held chapter. Preserve source identities and artwork without rewriting to evade the hold; public npm submission remains deferred.
