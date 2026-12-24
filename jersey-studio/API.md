# Jersey Studio: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#initial` — input ; declared attributes {"maxlength": "5", "value": "BB"}
- `#num` — input number; declared attributes {"type": "number", "min": "0", "max": "99", "value": "7"}
- `#color` — select ; options #246d9f, #153451, #73476d
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#jersey` (svg)
- `#shirt` (path)
- `#initials` (text)
- `#number` (text)
- `#status` (p)

## Model and exact expected fixture

Color select controls SVG fill, initials are plain text and numeric number rounds/clamps0–99. Download serializes jersey SVG.

Set number24 and navy color; number displays24, shirt fill #153451; export contains24.

`#number` should read 24 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). User-triggered jersey.svg, no actual clothing purchase or official logo.

Accessibility: Native labels and text number/initials; inspect legibility on selected color without assuming contrast certification.
