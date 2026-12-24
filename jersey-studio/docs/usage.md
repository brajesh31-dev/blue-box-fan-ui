# Jersey Studio: working usage tutorial

Personalize a fictional team jersey preview by color and number, then export the actual design.

Color select controls SVG fill, initials are plain text and numeric number rounds/clamps0–99. Download serializes jersey SVG.

Set number24 and navy color; number displays24, shirt fill #153451; export contains24.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#num` with value `24`.
2. Value `#color` with value `#153451`.

Expected `#number` = **24**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. User-triggered jersey.svg, no actual clothing purchase or official logo.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
