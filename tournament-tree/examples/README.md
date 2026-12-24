# Tournament Tree: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `Taiki`.
2. Named `Kyo`.
3. Named `Final Taiki`.

Expected: CHAMPION Taiki at `#summary`. Choose Taiki and Kyo, then Final Taiki to show CHAMPION Taiki. Change first semifinal to Riku to reopen bracket.

Buttons expose aria-pressed and readable semifinal/final labels; final choices absent until both semis selected. Fictional bracket and roster only, no predictions or betting. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
