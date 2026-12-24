# Rally Sequence: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#rally` (ol)
- `#status` (p)

## Model and exact expected fixture

An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent.

Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

`#rally li:nth-child(2)` should read Visitor · Drop after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Explicit rally.json, no athletic technique or playbook guidance.

Accessibility: Buttons for labels are native, ordered list indicates each player/shot. Undo disables when empty.

## Named static action buttons

- `button[data-shot="Clear"]` — Clear
- `button[data-shot="Drop"]` — Drop
- `button[data-shot="Drive"]` — Drive
- `button[data-shot="Net"]` — Net

These controls intentionally have no IDs. The label and attribute identify their event handler; the fixture activates the native button.
