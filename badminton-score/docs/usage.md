# Badminton Score: working usage tutorial

Record a fictional simplified 21-point badminton game with deuce, 30-point cap and reversible scorekeeping.

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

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

Expected `#result` = **Taiki wins**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. No real match synchronization, official scoring certification or coaching advice.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
