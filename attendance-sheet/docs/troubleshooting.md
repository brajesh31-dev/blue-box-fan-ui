# Attendance Sheet: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

The expected independent fixture result is 0 present · 1 absent; inspect `#tally` after native events. Model: Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. This component is held from the proposed v0.1.1 code-only release because its runtime contains franchise character names. Do not remove labels, disabled states or focus outlines just to fit a layout. Each button includes current name/state; counts are text. Inspect keyboard focus after dynamic redraw.

**Local export limit:** Local attendance.csv contains fictional names only; do not use actual student information. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
