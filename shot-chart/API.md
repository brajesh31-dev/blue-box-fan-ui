# Shot Chart: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#kind` — select ; options Made, Missed
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#zones` (div)
- `#rate` (p)
- `#status` (p)

## Model and exact expected fixture

Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt.

Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

`#rate` should read 1/2 made · 50.0% after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Explicit local shot-chart.json, no real performance evaluation or coaching.

Accessibility: Zone buttons have stable accessible names and text counts; type selector and undo are native.
