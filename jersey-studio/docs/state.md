# Jersey Studio: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Color select controls SVG fill, initials are plain text and numeric number rounds/clamps0–99. Download serializes jersey SVG.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#number` and value 24.

Set number24 and navy color; number displays24, shirt fill #153451; export contains24.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The numeric field is rounded, bounded 0–99 and defaults to zero when blank; displayed SVG number may differ from the unnormalized native input. Initials use textContent without uppercase conversion or nonempty requirement. Markup maxlength restricts normal input. Save serializes the current original host SVG, not clothing manufacture or official merchandise; no SVG exported in this review.

### Input targets

- `#initial` — input ; declared attributes {"maxlength": "5", "value": "BB"}
- `#num` — input number; declared attributes {"type": "number", "min": "0", "max": "99", "value": "7"}
- `#color` — select ; options #246d9f, #153451, #73476d
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#jersey` (svg)
- `#shirt` (path)
- `#initials` (text)
- `#number` (text)
- `#status` (p)

User-triggered jersey.svg, no actual clothing purchase or official logo. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
