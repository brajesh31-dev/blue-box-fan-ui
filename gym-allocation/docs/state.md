# Gym Allocation: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Six blocks start empty; selected club can occupy at most three of six. Clicking occupied block releases it regardless of current club selection.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 2/6 USED.

Allocate first three blocks to default Badminton, attempt Block4 (limit message), then release Block1 to yield 2/6 USED.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

A click on an occupied block clears it regardless of the currently chosen club. Clicking a vacant block at the selected club cap (three) writes status and returns; successful later operations and Reset do not explicitly clear that message. The number of remaining blocks is the authoritative local projection. Redraw recreates controls and does not restore keyboard focus. No real facility reservation or club authorization occurs.

### Input targets

- `#club` — select ; options Badminton, Basketball
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#floor` (div)
- `#available` (p)
- `#status` (p)

Fictional court blocks; no actual booking, venue operation or safety assessment. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
