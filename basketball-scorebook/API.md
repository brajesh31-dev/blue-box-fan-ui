# Basketball Scorebook: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#team` — select ; options Home, Away
- `#undo` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

- `#summary` (span)
- `#home` (strong)
- `#away` (strong)
- `#events` (ol)
- `#status` (p)

## Model and exact expected fixture

An event array stores selected Home/Away and integer point values 1,2,3. Totals derive from event history; undo removes last event from either team.

Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero.

`#away` should read 2 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No remote scoreboard or actual match record; in-memory only.

Accessibility: The team select is native; score buttons display explicit point amounts. Event list and text totals supplement any visual scoreboard.

## Named static action buttons

- `button[data-p="1"]` — +1 Free throw
- `button[data-p="2"]` — +2 Basket
- `button[data-p="3"]` — +3 Basket

These controls intentionally have no IDs. The label and attribute identify their event handler; the fixture activates the native button.
