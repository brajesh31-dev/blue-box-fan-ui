# Lap Clock: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

**Interval and reset boundary:** Clock uses performance.now accumulated elapsed time; Start resumes, Pause freezes elapsed, Lap stores cumulative values only while running, displayed rows subtract previous cumulative timestamp. Reset erases all recorded laps, no per-lap undo; document is pausable rather than reversible. A fixed 80ms text refresh interval remains scheduled while paused/reset and displays frozen time; browser throttling affects refresh, not a certified timer. No audio, alarms, real event timing or export.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 LAPS.

Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#start` — button ; declared attributes {}
- `#pause` — button ; declared attributes {}
- `#lap` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#clock` (div)
- `#laps` (ol)
- `#status` (p)

Local toy stopwatch only, no medical/timing authority or audio. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
