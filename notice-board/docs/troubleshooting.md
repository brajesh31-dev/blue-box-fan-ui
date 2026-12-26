# Notice Board: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

The expected independent fixture result is 1 NOTICES; inspect `#summary` after native events. Model: Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. The proposed exact v0.1.1 code-only artifact contains no HTML, raster art or neutral SVG; supply compatible host markup and authorized decoration separately. Do not remove labels, disabled states or focus outlines just to fit a layout. Native text/search fields, accessible Pin/Remove IDs and aria-pressed; count and readable notice text. Dynamic rows may change focus.

**Local export limit:** Fictional local notices only; no network posting or data persistence. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
