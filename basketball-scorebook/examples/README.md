# Basketball Scorebook: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `+3 Basket`.
2. Value `#team` with value `Away`.
3. Named `+2 Basket`.

Expected: 2 at `#away`. Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero.

The team select is native; score buttons display explicit point amounts. Event list and text totals supplement any visual scoreboard. No remote scoreboard or actual match record; in-memory only. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. This executable local example needs its complete illustrated source chapter. Historical neutral v0.1.0 evidence is separate. The separate v0.1.1 software-only preview does not include HTML, artwork or named example fixtures; use compatible authorized test markup and verify actual package integration independently.
