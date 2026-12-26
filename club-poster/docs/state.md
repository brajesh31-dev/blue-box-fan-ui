# Club Poster: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Title, message, alignment and accent drive plain text and CSS. Export JSON includes title/body/align/accent exactly as current form values.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#heading` and value Welcome team.

Set title Welcome team and alignment center; heading text Welcome team, CSS center, JSON title same. Change message independently.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The constant POSTER PREVIEW summary is not a readiness check; empty title/message still render. Save calls draw again and serializes exactly title, body, align and accent, not a PNG/SVG or published notice. CSS text alignment and background change independently; review contrast after palette changes. Keep private or protected text out of demonstrations; no export executed.

### Input targets

- `#title` — input ; declared attributes {"maxlength": "45", "value": "Friendly match"}
- `#message` — textarea ; declared attributes {"maxlength": "160"}
- `#align` — select ; options left, center, right
- `#accent` — select ; options #216a9e, #783f62
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#poster` (div)
- `#heading` (h2)
- `#body` (p)
- `#status` (p)

Explicit local poster.json, no actual school notice publication. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
