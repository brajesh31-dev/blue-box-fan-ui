# Goal Notebook: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#target` — input number; declared attributes {"type": "number", "min": "1", "max": "50", "value": "12"}
- `#plus` — button ; declared attributes {}
- `#minus` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#pages` (div)
- `#reading` (strong)
- `#progress` (progress)
- `#status` (p)

## Model and exact expected fixture

Done begins3, target rounds/clamps1–50 and done clips if target decreases. Native plus/minus disable at target/zero; percentage rounds nearest integer.

Set target4 then plus for100% COMPLETE; plus disables. Minus gives75%; reset gives zero. Lower target check clipping.

`#summary` should read 100% COMPLETE after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional pages only; no external goals or personal profile.

Accessibility: Text reading, percentage and native progress element communicate progress independently of checkmark visuals.
