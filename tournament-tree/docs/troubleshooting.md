# Tournament Tree: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Choose Taiki and Kyo, then Final Taiki to show CHAMPION Taiki. Change first semifinal to Riku to reopen bracket.

The expected independent fixture result is CHAMPION Taiki; inspect `#summary` after native events. Model: Two semifinal choices unlock final choices. A change to either semifinal invalidates the old final champion; selecting same winner keeps it.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. This chapter is held source-only from the v0.1.1 code-only preview. Do not remove labels, disabled states or focus outlines just to fit a layout. Buttons expose aria-pressed and readable semifinal/final labels; final choices absent until both semis selected.

**Local export limit:** Fictional bracket and roster only, no predictions or betting. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Only when both semis are chosen are final candidates rendered. Changing either choice clears prior champion; activating the same semifinal winner is a no-op and keeps champion. Reset clears both semifinals and final; no undo or bracket prediction. Named data preserved source-only.
