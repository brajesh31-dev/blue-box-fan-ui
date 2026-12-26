# School Bell: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Sample intervals are half-open: time includes start, excludes end. Next moves to end of first period whose end exceeds current time. Outside all periods shows OFF TIMETABLE.

**Input boundary:** The silent visual timetable has half-open intervals. Empty native time is coerced to zero by split/map/reduce; clock becomes blank and summary OFF TIMETABLE, Next remains enabled and jumps to first period end08:30 (not first period start). Earlier than first period behaves similarly; after final end13:00 Next disables. No audio bell, timer, notification or real school timetable.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value Break.

Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#time` — input time; declared attributes {"type": "time", "value": "09:15"}
- `#next` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#clock` (div)
- `#day` (div)
- `#status` (p)

No real clock synchronization, audio bell, actual school timetable or alerts. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
