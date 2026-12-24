# Serve Draw: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

A local byte from crypto.getRandomValues modulo two selects Home or Away; history stores drawn side. The outcome is intentionally nondeterministic; initial coin displays question mark.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 DRAWS.

Draw once to observe one entry, undo returns zero and question mark. A fixture checks count, not a chosen random side.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#draw` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#coin` (div)
- `#history` (ol)
- `#status` (p)

No gambling, stakes, bet, external service or real assignment. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
