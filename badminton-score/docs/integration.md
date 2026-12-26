# Badminton Score: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `badminton-score/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./badminton-score --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-badminton-score-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Exact source scoring JS identifies a named franchise player in winner output. Held from v0.1.1 original-code-only preview. Existing illustrated source and historical v0.1.0 artifacts remain unchanged. No new v0.1.1 installation command for this held chapter. Preserve source identities and artwork without rewriting to evade the hold; public npm submission remains deferred.

### Real interaction integration

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#result` against Taiki wins. Reload the panel before repeating, because controls hold local state. Its script binds the actual companion DOM; it is not an exported library function, custom element, or custom-event bus. The complete illustrated source example requires its existing chapter HTML/art. The separate v0.1.1 software-only preview does not ship HTML/art or the example. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

No real match synchronization, official scoring certification or coaching advice. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
