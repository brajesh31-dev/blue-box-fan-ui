# Practice Calendar: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Select default Mon Morning Badminton and Book; 1/10 BOOKED. Book again to see duplicate message, then click occupied slot to return zero.

The expected independent fixture result is 1/10 BOOKED; inspect `#summary` after native events. Model: Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. The proposed v0.1.1 software-only preview omits HTML and artwork, including neutral replacements; test compatible authorized consumer markup and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Day/time/club native selects; slot buttons are accessible named and disabled while open because only occupied slots can be removed.

**Local export limit:** No actual calendar, notification or court reservation. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** The Map has ten fixed model slots. Occupied slot click deletes that key; open slot buttons disabled and are not booking actions. Booking uses separate day/slot/club controls. Deletion does not clear prior status, so compare actual occupied card labels/count; no real court booking or calendar service.
