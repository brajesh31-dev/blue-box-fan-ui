# Shot Tally: keyboard and feedback review

Numeric labels and textual invalid feedback supplement percentage bar; native range enforcement is not the only validation.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Default20 attempts12 made gives60.0%; set made25 to see Invalid. Reset restores 60.0%; set zero made/attempts to see em dash.

### Control inventory

- `#attempts` — input number; declared attributes {"type": "number", "min": "0", "max": "1000", "value": "20"}
- `#made` — input number; declared attributes {"type": "number", "min": "0", "max": "1000", "value": "12"}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects Invalid at `#pct`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
