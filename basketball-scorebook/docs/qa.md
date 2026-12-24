# Basketball Scorebook: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#away` → **2** after the actions below.

1. Named `+3 Basket`.
2. Value `#team` with value `Away`.
3. Named `+2 Basket`.

### Additional manual boundary case

Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero.

An event array stores selected Home/Away and integer point values 1,2,3. Totals derive from event history; undo removes last event from either team.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. The team select is native; score buttons display explicit point amounts. Event list and text totals supplement any visual scoreboard.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
