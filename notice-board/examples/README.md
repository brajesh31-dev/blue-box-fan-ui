# Notice Board: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#post`.
2. Named `Pin 2`.
3. Value `#query` with value `Friday`.

Expected: 1 NOTICES at `#summary`. Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

Native text/search fields, accessible Pin/Remove IDs and aria-pressed; count and readable notice text. Dynamic rows may change focus. Fictional local notices only; no network posting or data persistence. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
