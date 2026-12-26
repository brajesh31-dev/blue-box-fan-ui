# Doubles Pairing

![Original unofficial Doubles Pairing illustration](assets/doubles-pairing.webp)

Create two-person pairs from a fictional roster without duplicate player assignment.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

## Actual state boundary

Both selects are rebuilt from currently available fixed roster names after every successful pair or release. First defaults first available and second defaults next when possible; prior selection is not retained. Same-player selection rejected without mutation; a stale rejection message can persist after successful changes. Release indices reflect current rendered order. Named roster remains source-only.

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

Open `doubles-pairing/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./doubles-pairing --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-doubles-pairing-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Exact source JS embeds six named franchise/sample roster identities. Held from v0.1.1 original-code-only preview. Existing illustrated source and historical v0.1.0 artifacts remain unchanged. No new v0.1.1 installation command for this held chapter. Preserve source identities and artwork without rewriting to evade the hold; public npm submission remains deferred.
