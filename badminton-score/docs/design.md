# Badminton Score: design and responsive state

The fictional school sports club uses navy ink, pale paper, cobalt and sky-blue court accents. The original illustration supplies peaceful scene context; the live model is separate from artwork in the original illustrated source; historical v0.1.0 neutral-package records remain unchanged. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#172a54`
- `--jade`: `#2375a6`
- `--paper`: `#eaf3fa`
- `--cream`: `#ffffff`
- `--red`: `#21679e`
- `--gold`: `#8ea9c5`

### Local model and visual caveat

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. This chapter remains source-only from v0.1.1 because of named franchise data; preserve source artwork and rights.
