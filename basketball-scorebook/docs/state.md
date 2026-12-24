# Basketball Scorebook: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

An event array stores selected Home/Away and integer point values 1,2,3. Totals derive from event history; undo removes last event from either team.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#away` and value 2.

Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#team` — select ; options Home, Away
- `#undo` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#home` (strong)
- `#away` (strong)
- `#events` (ol)
- `#status` (p)

No remote scoreboard or actual match record; in-memory only. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
