# Practice Calendar: working usage tutorial

Book fictional club sessions in a weekly grid, detecting duplicate slot reservations and allowing removal.

Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry.

Select default Mon Morning Badminton and Book; 1/10 BOOKED. Book again to see duplicate message, then click occupied slot to return zero.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#book`.

Expected `#summary` = **1/10 BOOKED**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. No actual calendar, notification or court reservation.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
