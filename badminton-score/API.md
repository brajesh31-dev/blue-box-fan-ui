# Badminton Score: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#pa` — button ; declared attributes {}
- `#pb` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#a` (strong)
- `#b` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

`#result` should read Taiki wins after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No real match synchronization, official scoring certification or coaching advice.

Accessibility: Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.
