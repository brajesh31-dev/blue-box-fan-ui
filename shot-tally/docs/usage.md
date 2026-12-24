# Shot Tally: working usage tutorial

Enter sample attempts and successful shots to show exact percentage with a live bar and sensible validation.

Integer attempts 0–1000 and made 0–attempts. Invalid values produce Invalid and zero-width fill; zero attempts shows em dash instead of dividing by zero.

Default20 attempts12 made gives60.0%; set made25 to see Invalid. Reset restores 60.0%; set zero made/attempts to see em dash.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#made` with value `25`.

Expected `#pct` = **Invalid**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional arithmetic only; no personal performance monitoring or medical advice.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
