# Event Ticket: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Title, date and row update plain SVG text; no unique token or validation against real seats. Export serializes exact local ticket artwork.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#seat` and value B02.

Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The date output mirrors the native ISO date string. Empty title or date is copied as empty text; the constant FICTIONAL PASS summary does not certify valid event information. Export serializes the current host SVG outerHTML, including any entered text and host geometry, not the surrounding raster artwork. It is a locally drawn fictional pass, not admission, purchase, booking, or a valid travel or event document. No export executed in this review.

### Input targets

- `#title` — input ; declared attributes {"value": "Gym Festival", "maxlength": "16"}
- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-23"}
- `#row` — select ; options A01, A02, B01, B02
- `#export` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#ticket` (svg)
- `#event` (text)
- `#date` (text)
- `#seat` (text)
- `#status` (p)

Explicit local event-ticket.svg, not a valid admission credential or purchase. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
