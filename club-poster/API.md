# Club Poster: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#title` — input ; declared attributes {"maxlength": "45", "value": "Friendly match"}
- `#message` — textarea ; declared attributes {"maxlength": "160"}
- `#align` — select ; options left, center, right
- `#accent` — select ; options #216a9e, #783f62
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#poster` (div)
- `#heading` (h2)
- `#body` (p)
- `#status` (p)

## Model and exact expected fixture

Title, message, alignment and accent drive plain text and CSS. Export JSON includes title/body/align/accent exactly as current form values.

Set title Welcome team and alignment center; heading text Welcome team, CSS center, JSON title same. Change message independently.

`#heading` should read Welcome team after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Explicit local poster.json, no actual school notice publication.

Accessibility: Native inputs/selects and text heading/body; review reflow and readability manually.
