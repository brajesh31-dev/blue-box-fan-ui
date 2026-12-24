# Basketball Scorebook: working usage tutorial

Track one, two and three-point baskets by team and retain an inspectable event ledger.

An event array stores selected Home/Away and integer point values 1,2,3. Totals derive from event history; undo removes last event from either team.

Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `+3 Basket`.
2. Value `#team` with value `Away`.
3. Named `+2 Basket`.

Expected `#away` = **2**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. No remote scoreboard or actual match record; in-memory only.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
