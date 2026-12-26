# Basketball Scorebook

![Original unofficial Basketball Scorebook illustration](assets/basketball-scorebook.webp)

Track one, two and three-point baskets by team and retain an inspectable event ledger.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

An event array stores selected Home/Away and integer point values 1,2,3. Totals derive from event history; undo removes last event from either team.

## Actual state boundary

Summary counts basket entries, not points; Home/Away totals sum actual event values. Team selection applies only to future entries. Undo pops last event across both teams; Clear wipes history and is not undoable. No export, match record or scoring authority.

## Worked practice

Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero.

The independently executable example applies this sample from a fresh document:

1. Named `+3 Basket`.
2. Value `#team` with value `Away`.
3. Named `+2 Basket`.

Expected output: **2** from `#away`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

The team select is native; score buttons display explicit point amounts. Event list and text totals supplement any visual scoreboard.

No remote scoreboard or actual match record; in-memory only. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `basketball-scorebook/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./basketball-scorebook --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-basketball-scorebook-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, package metadata and original-software notices. It omits HTML, source illustrations, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized markup; declarations describe native selectors, not runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, use this conditional coordinate:

```sh
npm install @brajesh31-dev/bluebox-basketball-scorebook@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of current v0.1.1 availability. Public npm submission is deferred.
