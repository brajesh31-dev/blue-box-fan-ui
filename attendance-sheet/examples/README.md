# Attendance Sheet: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `Taiki · Unmarked`.
2. Named `Taiki · Present`.

Expected: 0 present · 1 absent at `#tally`. Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

Each button includes current name/state; counts are text. Inspect keyboard focus after dynamic redraw. Local attendance.csv contains fictional names only; do not use actual student information. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
