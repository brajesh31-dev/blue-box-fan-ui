# School Bell: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **Break** after the actions below.

1. Click `#next`.

### Additional manual boundary case

Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next.

Sample intervals are half-open: time includes start, excludes end. Next moves to end of first period whose end exceeds current time. Outside all periods shows OFF TIMETABLE.

**Additional empty-time and early-time check:** The silent visual timetable has half-open intervals. Empty native time is coerced to zero by split/map/reduce; clock becomes blank and summary OFF TIMETABLE, Next remains enabled and jumps to first period end08:30 (not first period start). Earlier than first period behaves similarly; after final end13:00 Next disables. No audio bell, timer, notification or real school timetable.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native time input and text current period, active timetable rows, and disabled advance state.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
