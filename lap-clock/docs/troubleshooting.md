# Lap Clock: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

The expected independent fixture result is 1 LAPS; inspect `#summary` after native events. Model: Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. The verified v0.1.1 software-only preview omits HTML and artwork, including neutral replacements; test compatible authorized consumer markup and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Start/Pause/Lap native controls expose disabled boundaries; readable clock and split list. Timer text refreshes around every 80 ms.

**Local export limit:** Local toy stopwatch only, no medical/timing authority or audio. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Clock uses performance.now accumulated elapsed time; Start resumes, Pause freezes elapsed, Lap stores cumulative values only while running, displayed rows subtract previous cumulative timestamp. Reset erases all recorded laps, no per-lap undo; document is pausable rather than reversible. A fixed 80ms text refresh interval remains scheduled while paused/reset and displays frozen time; browser throttling affects refresh, not a certified timer. No audio, alarms, real event timing or export.
