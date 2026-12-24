# Doubles Pairing: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#one` — select ; declared attributes {}
- `#two` — select ; declared attributes {}
- `#pair` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#pairs` (div)
- `#available` (div)
- `#status` (p)

## Model and exact expected fixture

Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

Use default two names to create 1 PAIRS; available options drop from six to four. Release 1 restores six. Select same player and inspect rejection.

`#summary` should read 1 PAIRS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional roster only; no personal data or actual participant assignment.

Accessibility: Native selects use visible names, pair control disables below two available; release is labeled by pair order.
