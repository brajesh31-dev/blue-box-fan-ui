# Match Comparison: working usage tutorial

Compare two fictional team score sequences side by side, with cumulative points and actual point differential.

Each comma-separated list contains up to12 unsigned integers0–100. Totals and point margin derive from valid lists; invalid input clears graph and shows prompt.

Default Home +5; Swap teams gives Away +5. Set Home oops to inspect Enter 1–12 scores, 0–100.; valid restore recalculates.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#swap`.

Expected `#margin` = **Away +5**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional score comparison, no prediction, betting or coaching.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
