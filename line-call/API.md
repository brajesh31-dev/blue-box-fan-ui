# Line Call: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#x` — input range; declared attributes {"type": "range", "min": "0", "max": "300", "value": "150"}
- `#y` — input range; declared attributes {"type": "range", "min": "0", "max": "240", "value": "120"}
- `#line` — button ; declared attributes {}

- `#summary` (span)
- `#dot` (circle)
- `#call` (p)
- `#status` (p)

## Model and exact expected fixture

Range values set a dot coordinate; the sample rectangle includes x45–255 and y30–210 inclusive. The on-line button sets 45,120, which is IN.

Move x to 20 to show OUT, then Place on line to show IN. The marker x coordinate is 45 and y120.

`#call` should read IN after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Decorative geometric classification only, not real line judging or coaching.

Accessibility: Native ranges and explicit IN/OUT text complement the model SVG; adjust each range with keyboard.
