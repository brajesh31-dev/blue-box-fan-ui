# Lap Clock

![Original unofficial Lap Clock illustration](assets/lap-clock.webp)

Run a pausable local elapsed-time stopwatch and record lap splits for fictional club event timing.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

## Actual state boundary

Clock uses performance.now accumulated elapsed time; Start resumes, Pause freezes elapsed, Lap stores cumulative values only while running, displayed rows subtract previous cumulative timestamp. Reset erases all recorded laps, no per-lap undo; document is pausable rather than reversible. A fixed 80ms text refresh interval remains scheduled while paused/reset and displays frozen time; browser throttling affects refresh, not a certified timer. No audio, alarms, real event timing or export.

## Worked practice

Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

The independently executable example applies this sample from a fresh document:

1. Click `#start`.
2. Click `#lap`.
3. Click `#pause`.

Expected output: **1 LAPS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Start/Pause/Lap native controls expose disabled boundaries; readable clock and split list. Timer text refreshes around every 80 ms.

Local toy stopwatch only, no medical/timing authority or audio. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `lap-clock/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./lap-clock --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-lap-clock-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, package metadata and original-software notices. It omits HTML, source illustrations, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized markup; declarations describe native selectors, not runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, use this conditional coordinate:

```sh
npm install @brajesh31-dev/bluebox-lap-clock@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of current v0.1.1 availability. Public npm submission is deferred.
