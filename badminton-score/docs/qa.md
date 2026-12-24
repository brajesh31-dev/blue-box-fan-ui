# Badminton Score: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#result` → **Taiki wins** after the actions below.

1. Click `#pa`.
2. Click `#pa`.
3. Click `#pa`.
4. Click `#pa`.
5. Click `#pa`.
6. Click `#pa`.
7. Click `#pa`.
8. Click `#pa`.
9. Click `#pa`.
10. Click `#pa`.
11. Click `#pa`.
12. Click `#pa`.
13. Click `#pa`.
14. Click `#pa`.
15. Click `#pa`.
16. Click `#pa`.
17. Click `#pa`.
18. Click `#pa`.
19. Click `#pa`.
20. Click `#pa`.
21. Click `#pa`.

### Additional manual boundary case

Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
