# Attendance Sheet: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#tally` and value 0 present · 1 absent.

Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Each roster button cycles unmarked → present → absent → unmarked. Reset reinstates unmarked for all five. Save is available at zero marked and emits the full fictional roster in fixed order, not just marked entries. Buttons are rebuilt after each transition without explicit focus restoration. Franchise names reside in the exact runtime, so it is held from the proposed code-only release. No real attendance service or CSV export executed.

### Input targets

- `#reset` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#roster` (div)
- `#tally` (p)
- `#status` (p)

Local attendance.csv contains fictional names only; do not use actual student information. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
