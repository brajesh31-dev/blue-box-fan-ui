# Badminton Score: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

The expected independent fixture result is Taiki wins; inspect `#result` after native events. Model: Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. This chapter is held source-only from the v0.1.1 code-only preview. Do not remove labels, disabled states or focus outlines just to fit a layout. Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.

**Local export limit:** No real match synchronization, official scoring certification or coaching advice. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Normal scoring starts at zero and halts on first winner through native disabled buttons plus winner guard. At 20–20 extended play continues, and at 29–29 the next point reaches30 and wins. Reset clears scores and undo stack, not an undoable edit. Undo after win restores earlier pair and re-enables scoring. This named model stays source-only, not official rules certification or real competition.
