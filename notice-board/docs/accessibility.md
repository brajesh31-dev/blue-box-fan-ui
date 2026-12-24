# Notice Board: keyboard and feedback review

Native text/search fields, accessible Pin/Remove IDs and aria-pressed; count and readable notice text. Dynamic rows may change focus.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

### Control inventory

- `#entry` — input ; declared attributes {"maxlength": "80", "value": "Friendly match Friday"}
- `#post` — button ; declared attributes {}
- `#query` — input search; declared attributes {"type": "search"}
- `#undo` — button ; declared attributes {}

### Output feedback

The fixture expects 1 NOTICES at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
