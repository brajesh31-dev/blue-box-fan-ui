# Shot Chart: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `Paint`.
2. Value `#kind` with value `Missed`.
3. Named `Paint`.

Expected: 1/2 made · 50.0% at `#rate`. Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

Zone buttons have stable accessible names and text counts; type selector and undo are native. Explicit local shot-chart.json, no real performance evaluation or coaching. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
