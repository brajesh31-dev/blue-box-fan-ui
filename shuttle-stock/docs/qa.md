# Shuttle Stock: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#total` → **37 shuttles** after the actions below.

1. Click `#tube`.
2. Click `#use`.
3. Click `#undo`.

### Additional manual boundary case

Add tube to37; use one to36, three tubes zero loose; Undo restores37 and one loose. Reset returns25.

Initial25 units; adding tube adds12 and can reach120 max; remove subtracts1; snapshot history restores prior count. Display full tubes floor(n/12), loose n mod12.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Buttons disable at empty/add cap and undo without history; text count conveys stock beyond tiny visual dots.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
