# Doubles Pairing: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `doubles-pairing/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./doubles-pairing --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-doubles-pairing-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Exact source JS embeds six named franchise/sample roster identities. Held from v0.1.1 original-code-only preview. Existing illustrated source and historical v0.1.0 artifacts remain unchanged. No new v0.1.1 installation command for this held chapter. Preserve source identities and artwork without rewriting to evade the hold; public npm submission remains deferred.

### Real interaction integration

Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 1 PAIRS. Reload the panel before repeating, because controls hold local state. Its script binds the actual companion DOM; it is not an exported library function, custom element, or custom-event bus. The complete illustrated source example requires its existing chapter HTML/art. The separate v0.1.1 software-only preview does not ship HTML/art or the example. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Fictional roster only; no personal data or actual participant assignment. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
