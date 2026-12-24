# Serve Draw: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#draw` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

- `#summary` (span)
- `#coin` (div)
- `#history` (ol)
- `#status` (p)

## Model and exact expected fixture

A local byte from crypto.getRandomValues modulo two selects Home or Away; history stores drawn side. The outcome is intentionally nondeterministic; initial coin displays question mark.

Draw once to observe one entry, undo returns zero and question mark. A fixture checks count, not a chosen random side.

`#summary` should read 1 DRAWS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No gambling, stakes, bet, external service or real assignment.

Accessibility: Use native Draw/Undo/Clear; latest outcome and history are readable text; undo disables when empty.
