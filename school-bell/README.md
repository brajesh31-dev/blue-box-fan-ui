# School Bell

![Original unofficial School Bell illustration](assets/school-bell.webp)

Move a simulated school clock and identify the class period or break from a fictional timetable.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Sample intervals are half-open: time includes start, excludes end. Next moves to end of first period whose end exceeds current time. Outside all periods shows OFF TIMETABLE.

## Actual state boundary

The silent visual timetable has half-open intervals. Empty native time is coerced to zero by split/map/reduce; clock becomes blank and summary OFF TIMETABLE, Next remains enabled and jumps to first period end08:30 (not first period start). Earlier than first period behaves similarly; after final end13:00 Next disables. No audio bell, timer, notification or real school timetable.

## Worked practice

Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next.

The independently executable example applies this sample from a fresh document:

1. Click `#next`.

Expected output: **Break** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native time input and text current period, active timetable rows, and disabled advance state.

No real clock synchronization, audio bell, actual school timetable or alerts. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `school-bell/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./school-bell --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-school-bell-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, package metadata and original-software notices. It omits HTML, source illustrations, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized markup; declarations describe native selectors, not runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, use this conditional coordinate:

```sh
npm install @brajesh31-dev/bluebox-school-bell@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of current v0.1.1 availability. Public npm submission is deferred.
