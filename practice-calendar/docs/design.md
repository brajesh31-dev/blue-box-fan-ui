# Practice Calendar: design and responsive state

The fictional school sports club uses navy ink, pale paper, cobalt and sky-blue court accents. The original illustration supplies peaceful scene context; the live model is separate from artwork in the original illustrated source; historical v0.1.0 neutral-package records remain unchanged. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#172a54`
- `--jade`: `#265689`
- `--paper`: `#eaf3fa`
- `--cream`: `#ffffff`
- `--red`: `#21679e`
- `--gold`: `#8ea9c5`

### Local model and visual caveat

Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry.

Day/time/club native selects; slot buttons are accessible named and disabled while open because only occupied slots can be removed.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. The proposed v0.1.1 preview contains exact original JS/CSS and vetted type-only declarations but no HTML or artwork, including neutral replacements. Supply compatible authorized markup and independently authorized decoration if needed.
