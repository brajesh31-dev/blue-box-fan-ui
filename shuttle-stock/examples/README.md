# Shuttle Stock: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#tube`.
2. Click `#use`.
3. Click `#undo`.

Expected: 37 shuttles at `#total`. Add tube to37; use one to36, three tubes zero loose; Undo restores37 and one loose. Reset returns25.

Buttons disable at empty/add cap and undo without history; text count conveys stock beyond tiny visual dots. Local arithmetic only, no inventory purchase. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
