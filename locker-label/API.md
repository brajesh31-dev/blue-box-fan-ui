# Locker Label: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#name` — input ; declared attributes {"value": "TI", "maxlength": "5"}
- `#num` — input number; declared attributes {"type": "number", "min": "1", "max": "999", "value": "17"}
- `#club` — select ; options Badminton, Basketball
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#label` (svg)
- `#bg` (rect)
- `#initial` (text)
- `#number` (text)
- `#sport` (text)
- `#status` (p)

## Model and exact expected fixture

Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG.

Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

`#number` should read 008 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Explicit local locker.svg, no real locker assignment or external artwork.

Accessibility: Native labels and number limits; text remains visible in vector irrespective of color; no reliance on color alone.
