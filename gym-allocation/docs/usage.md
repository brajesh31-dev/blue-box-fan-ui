# Gym Allocation: working usage tutorial

Allocate two model clubs across six court blocks with a limited block allowance and release blocks by clicking.

Six blocks start empty; selected club can occupy at most three of six. Clicking occupied block releases it regardless of current club selection.

Allocate first three blocks to default Badminton, attempt Block4 (limit message), then release Block1 to yield 2/6 USED.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Block 1 Open`.
2. Named `Block 2 Open`.
3. Named `Block 3 Open`.
4. Named `Block 4 Open`.
5. Named `Block 1 Badminton`.

Expected `#summary` = **2/6 USED**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional court blocks; no actual booking, venue operation or safety assessment.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
