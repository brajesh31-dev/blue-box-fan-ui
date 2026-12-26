# Notice Board

![Original unofficial Notice Board illustration](assets/notice-board.webp)

Post and search fictional student club notices, pin important items, and remove them with undo.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state.

## Worked practice

Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

The independently executable example applies this sample from a fresh document:

1. Click `#post`.
2. Named `Pin 2`.
3. Value `#query` with value `Friday`.

Expected output: **1 NOTICES** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native text/search fields, accessible Pin/Remove IDs and aria-pressed; count and readable notice text. Dynamic rows may change focus.

Fictional local notices only; no network posting or data persistence. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `notice-board/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./notice-board --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-notice-board-0.1.0.tgz --ignore-scripts
```

Only after this independently reviewed v0.1.1 exact code-only artifact is actually published to GitHub Packages and you authenticate for that registry, the conditional package command is:

```sh
npm install @brajesh31-dev/bluebox-notice-board@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.1.1 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./notice-board`, `./notice-board/style.css`, `./notice-board/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted.
