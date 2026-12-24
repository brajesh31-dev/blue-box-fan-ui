# Doubles Pairing: working usage tutorial

Create two-person pairs from a fictional roster without duplicate player assignment.

Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

Use default two names to create 1 PAIRS; available options drop from six to four. Release 1 restores six. Select same player and inspect rejection.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#pair`.

Expected `#summary` = **1 PAIRS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional roster only; no personal data or actual participant assignment.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
