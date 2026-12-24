# Photo Layout: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#text` — input ; declared attributes {"maxlength": "25", "value": "After school club"}
- `#color` — select ; options #225f94, #76557b, #2c5546
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#frame` (svg)
- `#border` (rect)
- `#caption` (text)
- `#status` (p)

## Model and exact expected fixture

Plain caption text and predefined color update the SVG frame. The vector contains geometric design without external photo artwork.

Set caption Gym friends and Lilac, observe text Gym friends and border fill #76557b. Download includes caption.

`#caption` should read Gym friends after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local photo-layout.svg, no personal photo upload or transmission.

Accessibility: Native text/select labels and visible caption, no dependency on externally fetched image.
