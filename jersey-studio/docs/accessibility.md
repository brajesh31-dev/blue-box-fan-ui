# Jersey Studio: keyboard and feedback review

Native labels and text number/initials; inspect legibility on selected color without assuming contrast certification.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set number24 and navy color; number displays24, shirt fill #153451; export contains24.

### Control inventory

- `#initial` — input ; declared attributes {"maxlength": "5", "value": "BB"}
- `#num` — input number; declared attributes {"type": "number", "min": "0", "max": "99", "value": "7"}
- `#color` — select ; options #246d9f, #153451, #73476d
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 24 at `#number`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
