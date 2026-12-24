# School Bell: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#time` — input time; declared attributes {"type": "time", "value": "09:15"}
- `#next` — button ; declared attributes {}

- `#summary` (span)
- `#clock` (div)
- `#day` (div)
- `#status` (p)

## Model and exact expected fixture

Sample intervals are half-open: time includes start, excludes end. Next moves to end of first period whose end exceeds current time. Outside all periods shows OFF TIMETABLE.

Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next.

`#summary` should read Break after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No real clock synchronization, audio bell, actual school timetable or alerts.

Accessibility: Native time input and text current period, active timetable rows, and disabled advance state.
