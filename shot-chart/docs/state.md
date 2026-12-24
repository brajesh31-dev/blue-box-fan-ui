# Shot Chart: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#rate` and value 1/2 made · 50.0%.

Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#kind` — select ; options Made, Missed
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#zones` (div)
- `#rate` (p)
- `#status` (p)

Explicit local shot-chart.json, no real performance evaluation or coaching. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
