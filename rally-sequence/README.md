# Rally Sequence

![Original unofficial Rally Sequence illustration](assets/rally-sequence.webp)

Record an imagined sequence of rally shots, alternate player labels automatically, and undo or export the sequence.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent.

## Worked practice

Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

The independently executable example applies this sample from a fresh document:

1. Named `Clear`.
2. Named `Drop`.

Expected output: **Visitor · Drop** from `#rally li:nth-child(2)`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Buttons for labels are native, ordered list indicates each player/shot. Undo disables when empty.

Explicit rally.json, no athletic technique or playbook guidance. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `rally-sequence/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./rally-sequence --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-rally-sequence-0.1.0.tgz --ignore-scripts
```

The historical illustrated v0.1.0 source and registry records remain unchanged. This component is held from the proposed separately reviewed v0.1.1 code-only release because franchise character names are in the original runtime itself. Removing raster illustrations alone does not resolve that boundary. No new registry command is offered; public npm submissions remain deferred.
