# Goal Notebook

![Original unofficial Goal Notebook illustration](assets/goal-notebook.webp)

Set a fictional club notebook completion goal, add completed pages and visualize progress without exceeding the target.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Done begins3, target rounds/clamps1–50 and done clips if target decreases. Native plus/minus disable at target/zero; percentage rounds nearest integer.

## Worked practice

Set target4 then plus for100% COMPLETE; plus disables. Minus gives75%; reset gives zero. Lower target check clipping.

The independently executable example applies this sample from a fresh document:

1. Value `#target` with value `4`.
2. Click `#plus`.

Expected output: **100% COMPLETE** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Text reading, percentage and native progress element communicate progress independently of checkmark visuals.

Fictional pages only; no external goals or personal profile. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `goal-notebook/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./goal-notebook --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-goal-notebook-0.1.0.tgz --ignore-scripts
```

Only after this independently reviewed v0.1.1 exact code-only artifact is actually published to GitHub Packages and you authenticate for that registry, the conditional package command is:

```sh
npm install @brajesh31-dev/bluebox-goal-notebook@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.1.1 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./goal-notebook`, `./goal-notebook/style.css`, `./goal-notebook/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted.
