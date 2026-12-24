# Kit Check: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#all` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}
- `#export` — button ; declared attributes {}

- `#summary` (span)
- `#kit` (div)
- `#bar` (progress)
- `#status` (p)

## Model and exact expected fixture

Five fixed item names form a set of selected values. Check all replaces set; Uncheck all clears it. Export contains ordered fixed item names and per-item checked booleans.

Check Racket and read 1/5 CHECKED. Export checks Racket true; uncheck all returns zero. Check all gives five.

`#summary` should read 1/5 CHECKED after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). User-triggered local kit.json, no actual equipment safety certification.

Accessibility: Native labeled checkboxes redraw after selection; inspect focus after dynamic rebuild, and read count/progress text.
