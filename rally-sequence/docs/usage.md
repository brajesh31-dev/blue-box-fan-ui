# Rally Sequence: working usage tutorial

Record an imagined sequence of rally shots, alternate player labels automatically, and undo or export the sequence.

An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent.

Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Clear`.
2. Named `Drop`.

Expected `#rally li:nth-child(2)` = **Visitor · Drop**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Explicit rally.json, no athletic technique or playbook guidance.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
