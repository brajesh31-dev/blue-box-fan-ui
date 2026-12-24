# Match Comparison: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#home` — input ; declared attributes {"value": "12,18,17"}
- `#away` — input ; declared attributes {"value": "15,13,14"}
- `#swap` — button ; declared attributes {}

- `#summary` (span)
- `#graph` (div)
- `#margin` (p)
- `#status` (p)

## Model and exact expected fixture

Each comma-separated list contains up to12 unsigned integers0–100. Totals and point margin derive from valid lists; invalid input clears graph and shows prompt.

Default Home +5; Swap teams gives Away +5. Set Home oops to inspect Enter 1–12 scores, 0–100.; valid restore recalculates.

`#margin` should read Away +5 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional score comparison, no prediction, betting or coaching.

Accessibility: Native text fields, labeled summary and margin; invalid output text, not just absent graph.
