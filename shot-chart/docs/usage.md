# Shot Chart: working usage tutorial

Plot fictional made and missed basketball attempts into court zones; calculate zone totals and export the attempt data.

Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt.

Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Paint`.
2. Value `#kind` with value `Missed`.
3. Named `Paint`.

Expected `#rate` = **1/2 made · 50.0%**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Explicit local shot-chart.json, no real performance evaluation or coaching.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
