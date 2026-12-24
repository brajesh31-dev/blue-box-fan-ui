# Goal Notebook: keyboard and feedback review

Text reading, percentage and native progress element communicate progress independently of checkmark visuals.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set target4 then plus for100% COMPLETE; plus disables. Minus gives75%; reset gives zero. Lower target check clipping.

### Control inventory

- `#target` — input number; declared attributes {"type": "number", "min": "1", "max": "50", "value": "12"}
- `#plus` — button ; declared attributes {}
- `#minus` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 100% COMPLETE at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
