# Locker Label: working usage tutorial

Personalize and export a printable vector locker label with club, initials and number.

Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG.

Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#name` with value `CH`.
2. Value `#num` with value `8`.

Expected `#number` = **008**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Explicit local locker.svg, no real locker assignment or external artwork.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
