# Serve Draw: working usage tutorial

Arrange a fair coin draw for fictional starting sides, keeping a reversible draw log.

A local byte from crypto.getRandomValues modulo two selects Home or Away; history stores drawn side. The outcome is intentionally nondeterministic; initial coin displays question mark.

Draw once to observe one entry, undo returns zero and question mark. A fixture checks count, not a chosen random side.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#draw`.

Expected `#summary` = **1 DRAWS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. No gambling, stakes, bet, external service or real assignment.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
