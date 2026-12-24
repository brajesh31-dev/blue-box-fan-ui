# Court Positions: working usage tutorial

Choose a model player and move their marker among nine labeled court cells; prevent marker overlap.

Taiki begins cell1 and Kyo cell9. Selected player may move to open cell or own cell; overlap rejected. Swap exchanges positions.

Select default Taiki, activate Cell 5 Open, inspect fifth button text Taiki. Swap and fifth becomes Kyo; Reset restores endpoints.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Cell 5 Open`.

Expected `#court button:nth-child(5)` = **Taiki**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Decorative nine-cell model, no real positioning or coaching.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
