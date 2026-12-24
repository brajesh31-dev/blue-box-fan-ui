# Basketball Scorebook: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero.

The expected independent fixture result is 2; inspect `#away` after native events. Model: An event array stores selected Home/Away and integer point values 1,2,3. Totals derive from event history; undo removes last event from either team.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. The team select is native; score buttons display explicit point amounts. Event list and text totals supplement any visual scoreboard.

**Local export limit:** No remote scoreboard or actual match record; in-memory only. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
