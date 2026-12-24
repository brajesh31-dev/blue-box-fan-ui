# Shuttle Stock: working usage tutorial

Manage sample shuttle stock as full tubes and loose units, with exact totals and stock limits.

Initial25 units; adding tube adds12 and can reach120 max; remove subtracts1; snapshot history restores prior count. Display full tubes floor(n/12), loose n mod12.

Add tube to37; use one to36, three tubes zero loose; Undo restores37 and one loose. Reset returns25.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#tube`.
2. Click `#use`.
3. Click `#undo`.

Expected `#total` = **37 shuttles**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local arithmetic only, no inventory purchase.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
