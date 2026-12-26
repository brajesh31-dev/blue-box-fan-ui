# Lap Clock: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#start`.
2. Click `#lap`.
3. Click `#pause`.

Expected: 1 LAPS at `#summary`. Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

Start/Pause/Lap native controls expose disabled boundaries; readable clock and split list. Timer text refreshes around every 80 ms. Local toy stopwatch only, no medical/timing authority or audio. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. This executable local example needs its complete illustrated source chapter. Historical neutral v0.1.0 evidence is separate. The separate v0.1.1 software-only preview does not include HTML, artwork or named example fixtures; use compatible authorized test markup and verify actual package integration independently.
