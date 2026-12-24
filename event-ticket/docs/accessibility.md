# Event Ticket: keyboard and feedback review

Native text/date/select labels; SVG ticket conveys readable event/date/seat text. Review print contrast manually.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match.

### Control inventory

- `#title` — input ; declared attributes {"value": "Gym Festival", "maxlength": "16"}
- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-23"}
- `#row` — select ; options A01, A02, B01, B02
- `#export` — button ; declared attributes {}

### Output feedback

The fixture expects B02 at `#seat`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
