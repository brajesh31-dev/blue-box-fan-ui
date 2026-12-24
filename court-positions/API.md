# Court Positions: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#player` — select ; options Taiki, Kyo
- `#swap` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#court` (div)
- `#status` (p)

## Model and exact expected fixture

Taiki begins cell1 and Kyo cell9. Selected player may move to open cell or own cell; overlap rejected. Swap exchanges positions.

Select default Taiki, activate Cell 5 Open, inspect fifth button text Taiki. Swap and fifth becomes Kyo; Reset restores endpoints.

`#court button:nth-child(5)` should read Taiki after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Decorative nine-cell model, no real positioning or coaching.

Accessibility: Nine actual native cell buttons use names including number and occupant; selected player via select. Inspect focus after dynamic redraw.
