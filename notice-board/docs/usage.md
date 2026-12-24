# Notice Board: working usage tutorial

Post and search fictional student club notices, pin important items, and remove them with undo.

Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state.

Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#post`.
2. Named `Pin 2`.
3. Value `#query` with value `Friday`.

Expected `#summary` = **1 NOTICES**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional local notices only; no network posting or data persistence.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
