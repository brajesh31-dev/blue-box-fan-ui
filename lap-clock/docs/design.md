# Lap Clock: design and responsive state

The fictional school sports club uses navy ink, pale paper, cobalt and sky-blue court accents. The original illustration supplies peaceful scene context; the live model is separate from artwork in the original illustrated source; historical v0.1.0 neutral-package records remain unchanged. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#172a54`
- `--jade`: `#4959ab`
- `--paper`: `#eaf3fa`
- `--cream`: `#ffffff`
- `--red`: `#21679e`
- `--gold`: `#8ea9c5`

### Local model and visual caveat

Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

Start/Pause/Lap native controls expose disabled boundaries; readable clock and split list. Timer text refreshes around every 80 ms.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. The proposed v0.1.1 preview contains exact original JS/CSS and vetted type-only declarations but no HTML or artwork, including neutral replacements. Supply compatible authorized markup and independently authorized decoration if needed.
