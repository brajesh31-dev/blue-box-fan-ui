# Doubles Pairing: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 PAIRS.

Use default two names to create 1 PAIRS; available options drop from six to four. Release 1 restores six. Select same player and inspect rejection.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#one` — select ; declared attributes {}
- `#two` — select ; declared attributes {}
- `#pair` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#pairs` (div)
- `#available` (div)
- `#status` (p)

Fictional roster only; no personal data or actual participant assignment. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
