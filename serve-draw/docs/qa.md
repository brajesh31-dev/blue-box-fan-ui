# Serve Draw: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **1 DRAWS** after the actions below.

1. Click `#draw`.

### Additional manual boundary case

Draw once to observe one entry, undo returns zero and question mark. A fixture checks count, not a chosen random side.

A local byte from crypto.getRandomValues modulo two selects Home or Away; history stores drawn side. The outcome is intentionally nondeterministic; initial coin displays question mark.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Use native Draw/Undo/Clear; latest outcome and history are readable text; undo disables when empty.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
