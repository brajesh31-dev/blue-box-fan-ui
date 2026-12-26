# Shot Chart: keyboard and feedback review

Zone buttons have stable accessible names, but aria-label contains only the zone name and overrides visible made/attempt text as the accessible name. The type selector and Undo are native. Verify whether the user can discover per-zone counts with assistive technology; the aggregate #rate is visible text and does not automatically provide per-zone accessible metadata. Document a real barrier rather than claim the count is announced.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

### Control inventory

- `#kind` — select ; options Made, Missed
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 1/2 made · 50.0% at `#rate`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
