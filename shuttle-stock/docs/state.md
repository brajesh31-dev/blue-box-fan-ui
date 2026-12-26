# Shuttle Stock: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Initial25 units; adding tube adds12 and can reach120 max; remove subtracts1; snapshot history restores prior count. Display full tubes floor(n/12), loose n mod12.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#total` and value 37 shuttles.

Add tube to37; use one to36, three tubes zero loose; Undo restores37 and one loose. Reset returns25.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The displayed full tube count is floor(n/12), with n mod 12 loose pieces. Adding a tube is allowed at 108 and disabled above 108, so count never exceeds 120 under normal enabled input. Use is disabled at zero. Raw callbacks rely on these native disabled states; do not manually enable or invoke them. Undo consumes one prior-count snapshot per successful mutation, Reset returns 25 and empties history. No actual inventory balance or purchase occurs.

### Input targets

- `#tube` — button ; declared attributes {}
- `#use` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#stock` (div)
- `#total` (div)
- `#status` (p)

Local arithmetic only, no inventory purchase. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
