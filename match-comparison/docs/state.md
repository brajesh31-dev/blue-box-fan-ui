# Match Comparison: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Each comma-separated list contains up to12 unsigned integers0–100. Totals and point margin derive from valid lists; invalid input clears graph and shows prompt.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#margin` and value Away +5.

Default Home +5; Swap teams gives Away +5. Set Home oops to inspect Enter 1–12 scores, 0–100.; valid restore recalculates.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Each independent list must have 1–12 comma tokens, each trimmed and matched against decimal digits with numeric value 0–100. Different list lengths are accepted; empty tokens are not. Invalid input clears the graph and sets the margin prompt but leaves the constant POINT TOTALS summary unchanged. Bar widths divide by maximum of the two sums and one, not a percent of combined points. These numbers are fictional arithmetic, not match odds, a winner prediction or betting guidance.

### Input targets

- `#home` — input ; declared attributes {"value": "12,18,17"}
- `#away` — input ; declared attributes {"value": "15,13,14"}
- `#swap` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#graph` (div)
- `#margin` (p)
- `#status` (p)

Fictional score comparison, no prediction, betting or coaching. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
