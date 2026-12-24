# Tournament Tree: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#tree` (div)
- `#status` (p)

## Model and exact expected fixture

Two semifinal choices unlock final choices. A change to either semifinal invalidates the old final champion; selecting same winner keeps it.

Choose Taiki and Kyo, then Final Taiki to show CHAMPION Taiki. Change first semifinal to Riku to reopen bracket.

`#summary` should read CHAMPION Taiki after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional bracket and roster only, no predictions or betting.

Accessibility: Buttons expose aria-pressed and readable semifinal/final labels; final choices absent until both semis selected.
