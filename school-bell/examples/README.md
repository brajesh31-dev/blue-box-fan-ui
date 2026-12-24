# School Bell: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#next`.

Expected: Break at `#summary`. Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next.

Native time input and text current period, active timetable rows, and disabled advance state. No real clock synchronization, audio bell, actual school timetable or alerts. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
