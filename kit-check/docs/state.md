# Kit Check: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Five fixed item names form a set of selected values. Check all replaces set; Uncheck all clears it. Export contains ordered fixed item names and per-item checked booleans.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1/5 CHECKED.

Check Racket and read 1/5 CHECKED. Export checks Racket true; uncheck all returns zero. Check all gives five.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#all` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}
- `#export` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#kit` (div)
- `#bar` (progress)
- `#status` (p)

User-triggered local kit.json, no actual equipment safety certification. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
