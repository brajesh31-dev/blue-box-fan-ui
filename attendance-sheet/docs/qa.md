# Attendance Sheet: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#tally` → **0 present · 1 absent** after the actions below.

1. Named `Taiki · Unmarked`.
2. Named `Taiki · Present`.

### Additional manual boundary case

Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Each button includes current name/state; counts are text. Inspect keyboard focus after dynamic redraw.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
