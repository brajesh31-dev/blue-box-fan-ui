# Attendance Sheet: working usage tutorial

Cycle each fictional club member between unmarked, present and absent, with totals and a CSV export.

Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Taiki · Unmarked`.
2. Named `Taiki · Present`.

Expected `#tally` = **0 present · 1 absent**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local attendance.csv contains fictional names only; do not use actual student information.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
