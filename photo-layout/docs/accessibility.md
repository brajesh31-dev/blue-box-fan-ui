# Photo Layout: keyboard and feedback review

Native text/select labels and visible caption, no dependency on externally fetched image.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set caption Gym friends and Lilac, observe text Gym friends and border fill #76557b. Download includes caption.

### Control inventory

- `#text` — input ; declared attributes {"maxlength": "25", "value": "After school club"}
- `#color` — select ; options #225f94, #76557b, #2c5546
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects Gym friends at `#caption`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
