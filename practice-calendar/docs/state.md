# Practice Calendar: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1/10 BOOKED.

Select default Mon Morning Badminton and Book; 1/10 BOOKED. Book again to see duplicate message, then click occupied slot to return zero.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#day` — select ; options Mon, Tue, Wed, Thu, Fri
- `#slot` — select ; options Morning, Afternoon
- `#club` — select ; options Badminton, Basketball
- `#book` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#week` (div)
- `#status` (p)

No actual calendar, notification or court reservation. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
