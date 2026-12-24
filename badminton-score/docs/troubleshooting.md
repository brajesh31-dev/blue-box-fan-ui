# Badminton Score: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

The expected independent fixture result is Taiki wins; inspect `#result` after native events. Model: Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.

**Local export limit:** No real match synchronization, official scoring certification or coaching advice. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
