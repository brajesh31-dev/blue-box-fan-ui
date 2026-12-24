# Shot Tally: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#attempts` — input number; declared attributes {"type": "number", "min": "0", "max": "1000", "value": "20"}
- `#made` — input number; declared attributes {"type": "number", "min": "0", "max": "1000", "value": "12"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#pct` (div)
- `#fill` (i)
- `#ratio` (p)
- `#status` (p)

## Model and exact expected fixture

Integer attempts 0–1000 and made 0–attempts. Invalid values produce Invalid and zero-width fill; zero attempts shows em dash instead of dividing by zero.

Default20 attempts12 made gives60.0%; set made25 to see Invalid. Reset restores 60.0%; set zero made/attempts to see em dash.

`#pct` should read Invalid after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional arithmetic only; no personal performance monitoring or medical advice.

Accessibility: Numeric labels and textual invalid feedback supplement percentage bar; native range enforcement is not the only validation.
