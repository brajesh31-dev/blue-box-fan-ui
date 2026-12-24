# Kit Check: working usage tutorial

Check a fictional club kit inventory before a match and export the checked list.

Five fixed item names form a set of selected values. Check all replaces set; Uncheck all clears it. Export contains ordered fixed item names and per-item checked booleans.

Check Racket and read 1/5 CHECKED. Export checks Racket true; uncheck all returns zero. Check all gives five.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Racket`.

Expected `#summary` = **1/5 CHECKED**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. User-triggered local kit.json, no actual equipment safety certification.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
