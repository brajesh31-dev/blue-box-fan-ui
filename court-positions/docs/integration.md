# Court Positions: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `court-positions/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./court-positions --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-court-positions-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Exact source JS embeds named franchise identities in its position model and swap paths. Held from v0.1.1 original-code-only preview. Existing illustrated source and historical v0.1.0 artifacts remain unchanged. No new v0.1.1 installation command for this held chapter. Preserve source identities and artwork without rewriting to evade the hold; public npm submission remains deferred.

### Real interaction integration

Taiki begins cell1 and Kyo cell9. Selected player may move to open cell or own cell; overlap rejected. Swap exchanges positions.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#court button:nth-child(5)` against Taiki. Reload the panel before repeating, because controls hold local state. Its script binds the actual companion DOM; it is not an exported library function, custom element, or custom-event bus. The complete illustrated source example requires its existing chapter HTML/art. The separate v0.1.1 software-only preview does not ship HTML/art or the example. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Decorative nine-cell model, no real positioning or coaching. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
