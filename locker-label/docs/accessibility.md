# Locker Label: keyboard and feedback review

Native labels and number limits; text remains visible in vector irrespective of color; no reliance on color alone.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

### Control inventory

- `#name` — input ; declared attributes {"value": "TI", "maxlength": "5"}
- `#num` — input number; declared attributes {"type": "number", "min": "1", "max": "999", "value": "17"}
- `#club` — select ; options Badminton, Basketball
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 008 at `#number`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
