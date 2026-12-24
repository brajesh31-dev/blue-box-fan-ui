# Club Poster: design and responsive state

The fictional school sports club uses navy ink, pale paper, cobalt and sky-blue court accents. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#172a54`
- `--jade`: `#136d92`
- `--paper`: `#eaf3fa`
- `--cream`: `#ffffff`
- `--red`: `#21679e`
- `--gold`: `#8ea9c5`

### Local model and visual caveat

Title, message, alignment and accent drive plain text and CSS. Export JSON includes title/body/align/accent exactly as current form values.

Native inputs/selects and text heading/body; review reflow and readability manually.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
