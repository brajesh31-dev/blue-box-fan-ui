# Shot Chart: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#rate` → **1/2 made · 50.0%** after the actions below.

1. Named `Paint`.
2. Value `#kind` with value `Missed`.
3. Named `Paint`.

### Additional manual boundary case

Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Zone buttons have stable accessible names and text counts; type selector and undo are native.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
