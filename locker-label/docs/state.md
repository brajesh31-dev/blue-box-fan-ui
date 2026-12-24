# Locker Label: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#number` and value 008.

Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#name` — input ; declared attributes {"value": "TI", "maxlength": "5"}
- `#num` — input number; declared attributes {"type": "number", "min": "1", "max": "999", "value": "17"}
- `#club` — select ; options Badminton, Basketball
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#label` (svg)
- `#bg` (rect)
- `#initial` (text)
- `#number` (text)
- `#sport` (text)
- `#status` (p)

Explicit local locker.svg, no real locker assignment or external artwork. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
