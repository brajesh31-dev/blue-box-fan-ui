# Event Ticket: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#seat` → **B02** after the actions below.

1. Value `#title` with value `Blue Match`.
2. Value `#row` with value `B02`.

### Additional manual boundary case

Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match.

Title, date and row update plain SVG text; no unique token or validation against real seats. Export serializes exact local ticket artwork.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native text/date/select labels; SVG ticket conveys readable event/date/seat text. Review print contrast manually.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
