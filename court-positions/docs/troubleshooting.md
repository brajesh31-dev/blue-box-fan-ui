# Court Positions: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Select default Taiki, activate Cell 5 Open, inspect fifth button text Taiki. Swap and fifth becomes Kyo; Reset restores endpoints.

The expected independent fixture result is Taiki; inspect `#court button:nth-child(5)` after native events. Model: Taiki begins cell1 and Kyo cell9. Selected player may move to open cell or own cell; overlap rejected. Swap exchanges positions.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. This chapter is held source-only from the v0.1.1 code-only preview. Do not remove labels, disabled states or focus outlines just to fit a layout. Nine actual native cell buttons use names including number and occupant; selected player via select. Inspect focus after dynamic redraw.

**Local export limit:** Decorative nine-cell model, no real positioning or coaching. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Selected player may move to their own position (no change) or an open cell. Occupied other cell rejected; Swap explicitly exchanges both positions. A prior overlap rejection status can persist after accepted move or reset. Nine buttons are rebuilt, so focus may change. Named data held source-only; no actual coaching or positioning service.
