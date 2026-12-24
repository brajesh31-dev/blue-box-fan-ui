# Rally Sequence: keyboard and feedback review

Buttons for labels are native, ordered list indicates each player/shot. Undo disables when empty.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

### Control inventory

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects Visitor · Drop at `#rally li:nth-child(2)`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
