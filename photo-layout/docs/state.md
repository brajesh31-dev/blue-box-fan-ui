# Photo Layout: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Plain caption text and predefined color update the SVG frame. The vector contains geometric design without external photo artwork.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#caption` and value Gym friends.

Set caption Gym friends and Lilac, observe text Gym friends and border fill #76557b. Download includes caption.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#text` — input ; declared attributes {"maxlength": "25", "value": "After school club"}
- `#color` — select ; options #225f94, #76557b, #2c5546
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#frame` (svg)
- `#border` (rect)
- `#caption` (text)
- `#status` (p)

Local photo-layout.svg, no personal photo upload or transmission. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
