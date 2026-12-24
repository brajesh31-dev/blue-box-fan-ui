# Practice Calendar: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#day` — select ; options Mon, Tue, Wed, Thu, Fri
- `#slot` — select ; options Morning, Afternoon
- `#club` — select ; options Badminton, Basketball
- `#book` — button ; declared attributes {}

- `#summary` (span)
- `#week` (div)
- `#status` (p)

## Model and exact expected fixture

Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry.

Select default Mon Morning Badminton and Book; 1/10 BOOKED. Book again to see duplicate message, then click occupied slot to return zero.

`#summary` should read 1/10 BOOKED after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No actual calendar, notification or court reservation.

Accessibility: Day/time/club native selects; slot buttons are accessible named and disabled while open because only occupied slots can be removed.
