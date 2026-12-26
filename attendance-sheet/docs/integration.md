# Attendance Sheet: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `attendance-sheet/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./attendance-sheet --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-attendance-sheet-0.1.0.tgz --ignore-scripts
```

The historical illustrated v0.1.0 source and registry records remain unchanged. This component is held from the proposed separately reviewed v0.1.1 code-only release because franchise character names are in the original runtime itself. Removing raster illustrations alone does not resolve that boundary. No new registry command is offered; public npm submissions remain deferred.

### Real interaction integration

Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#tally` against 0 present · 1 absent. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Local attendance.csv contains fictional names only; do not use actual student information. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
