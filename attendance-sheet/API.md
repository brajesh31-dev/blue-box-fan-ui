# Attendance Sheet: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#reset` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#roster` (div)
- `#tally` (p)
- `#status` (p)

## Model and exact expected fixture

Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

`#tally` should read 0 present · 1 absent after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local attendance.csv contains fictional names only; do not use actual student information.

Accessibility: Each button includes current name/state; counts are text. Inspect keyboard focus after dynamic redraw.
