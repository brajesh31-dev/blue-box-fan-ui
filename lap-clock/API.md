# Lap Clock: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#start` — button ; declared attributes {}
- `#pause` — button ; declared attributes {}
- `#lap` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#clock` (div)
- `#laps` (ol)
- `#status` (p)

## Model and exact expected fixture

Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

`#summary` should read 1 LAPS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local toy stopwatch only, no medical/timing authority or audio.

Accessibility: Start/Pause/Lap native controls expose disabled boundaries; readable clock and split list. Timer text refreshes around every 80 ms.
