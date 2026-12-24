# Practice Calendar: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#book`.

Expected: 1/10 BOOKED at `#summary`. Select default Mon Morning Badminton and Book; 1/10 BOOKED. Book again to see duplicate message, then click occupied slot to return zero.

Day/time/club native selects; slot buttons are accessible named and disabled while open because only occupied slots can be removed. No actual calendar, notification or court reservation. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
