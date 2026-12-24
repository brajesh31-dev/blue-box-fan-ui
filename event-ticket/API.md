# Event Ticket: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#title` — input ; declared attributes {"value": "Gym Festival", "maxlength": "16"}
- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-23"}
- `#row` — select ; options A01, A02, B01, B02
- `#export` — button ; declared attributes {}

- `#summary` (span)
- `#ticket` (svg)
- `#event` (text)
- `#date` (text)
- `#seat` (text)
- `#status` (p)

## Model and exact expected fixture

Title, date and row update plain SVG text; no unique token or validation against real seats. Export serializes exact local ticket artwork.

Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match.

`#seat` should read B02 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Explicit local event-ticket.svg, not a valid admission credential or purchase.

Accessibility: Native text/date/select labels; SVG ticket conveys readable event/date/seat text. Review print contrast manually.
