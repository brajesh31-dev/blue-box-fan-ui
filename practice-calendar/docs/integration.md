# Practice Calendar: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `practice-calendar/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./practice-calendar --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-practice-calendar-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, package metadata and original-software notices. It omits HTML, source illustrations, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized markup; declarations describe native selectors, not runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, use this conditional coordinate:

```sh
npm install @brajesh31-dev/bluebox-practice-calendar@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of current v0.1.1 availability. Public npm submission is deferred.

### Real interaction integration

Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 1/10 BOOKED. Reload the panel before repeating, because controls hold local state. Its script binds the actual companion DOM; it is not an exported library function, custom element, or custom-event bus. The complete illustrated source example requires its existing chapter HTML/art. The separate v0.1.1 software-only preview does not ship HTML/art or the example. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

No actual calendar, notification or court reservation. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
