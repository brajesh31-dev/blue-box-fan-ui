# Shuttle Stock: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#tube` — button ; declared attributes {}
- `#use` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#stock` (div)
- `#total` (div)
- `#status` (p)

## Model and exact expected fixture

Initial25 units; adding tube adds12 and can reach120 max; remove subtracts1; snapshot history restores prior count. Display full tubes floor(n/12), loose n mod12.

Add tube to37; use one to36, three tubes zero loose; Undo restores37 and one loose. Reset returns25.

`#total` should read 37 shuttles after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local arithmetic only, no inventory purchase.

Accessibility: Buttons disable at empty/add cap and undo without history; text count conveys stock beyond tiny visual dots.
