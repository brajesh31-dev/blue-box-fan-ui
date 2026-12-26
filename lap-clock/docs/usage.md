# Lap Clock: working usage tutorial

Run a pausable local elapsed-time stopwatch and record lap splits for fictional club event timing.

Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

**Timing boundary:** Clock uses performance.now accumulated elapsed time; Start resumes, Pause freezes elapsed, Lap stores cumulative values only while running, displayed rows subtract previous cumulative timestamp. Reset erases all recorded laps, no per-lap undo; document is pausable rather than reversible. A fixed 80ms text refresh interval remains scheduled while paused/reset and displays frozen time; browser throttling affects refresh, not a certified timer. No audio, alarms, real event timing or export.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#start`.
2. Click `#lap`.
3. Click `#pause`.

Expected `#summary` = **1 LAPS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local toy stopwatch only, no medical/timing authority or audio.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
