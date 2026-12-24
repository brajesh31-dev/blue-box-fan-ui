# Gym Allocation: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#club` — select ; options Badminton, Basketball
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#floor` (div)
- `#available` (p)
- `#status` (p)

## Model and exact expected fixture

Six blocks start empty; selected club can occupy at most three of six. Clicking occupied block releases it regardless of current club selection.

Allocate first three blocks to default Badminton, attempt Block4 (limit message), then release Block1 to yield 2/6 USED.

`#summary` should read 2/6 USED after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional court blocks; no actual booking, venue operation or safety assessment.

Accessibility: Each native button accessible name states block and club/Open; read textual limit and available count.
