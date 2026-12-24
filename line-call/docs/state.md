# Line Call: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Range values set a dot coordinate; the sample rectangle includes x45–255 and y30–210 inclusive. The on-line button sets 45,120, which is IN.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#call` and value IN.

Move x to 20 to show OUT, then Place on line to show IN. The marker x coordinate is 45 and y120.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#x` — input range; declared attributes {"type": "range", "min": "0", "max": "300", "value": "150"}
- `#y` — input range; declared attributes {"type": "range", "min": "0", "max": "240", "value": "120"}
- `#line` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#dot` (circle)
- `#call` (p)
- `#status` (p)

Decorative geometric classification only, not real line judging or coaching. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
