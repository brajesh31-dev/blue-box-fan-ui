# Tournament Tree: working usage tutorial

Choose semifinal winners and then the fictional final champion; resetting a semifinal invalidates its downstream result.

Two semifinal choices unlock final choices. A change to either semifinal invalidates the old final champion; selecting same winner keeps it.

Choose Taiki and Kyo, then Final Taiki to show CHAMPION Taiki. Change first semifinal to Riku to reopen bracket.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Taiki`.
2. Named `Kyo`.
3. Named `Final Taiki`.

Expected `#summary` = **CHAMPION Taiki**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional bracket and roster only, no predictions or betting.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
