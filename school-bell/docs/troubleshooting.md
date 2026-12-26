# School Bell: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next.

The expected independent fixture result is Break; inspect `#summary` after native events. Model: Sample intervals are half-open: time includes start, excludes end. Next moves to end of first period whose end exceeds current time. Outside all periods shows OFF TIMETABLE.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. The verified v0.1.1 software-only preview omits HTML and artwork, including neutral replacements; test compatible authorized consumer markup and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Native time input and text current period, active timetable rows, and disabled advance state.

**Local export limit:** No real clock synchronization, audio bell, actual school timetable or alerts. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** The silent visual timetable has half-open intervals. Empty native time is coerced to zero by split/map/reduce; clock becomes blank and summary OFF TIMETABLE, Next remains enabled and jumps to first period end08:30 (not first period start). Earlier than first period behaves similarly; after final end13:00 Next disables. No audio bell, timer, notification or real school timetable.
