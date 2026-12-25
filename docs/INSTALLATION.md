# Installation, local and code-only editions

Use git clone, then serve the repository root over loopback HTTP. Open index.html in a browser or a component folder for standalone. Examples need same-origin HTTP for local fixture JSON. No account or runtime dependency needed.

Illustrated manifests are private to prevent accidental registry publication. Use npm pack with --offline --ignore-scripts and install the resulting local tgz. Independent package names are recorded in [catalog](../catalog.json) and each component guide. The [public code-only v0.1.0 release](https://github.com/brajesh31-dev/blue-box-fan-ui/releases/tag/v0.1.0) contains a neutral umbrella package and 25 independent packages. With your authorized GitHub Packages registry session:

```sh
npm install @brajesh31-dev/blue-box-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/bluebox-rally-sequence@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The [package catalog](../catalog.json) gives the other exact scoped package names and versions. For local installation, use the explicit code-only `.tgz` release attachments and verify each checksum against SHA256SUMS before installation. Avoid the automatically generated repository source archives if you need the code-only edition. No public npm registry publishing.

The neutral staged package replaces original raster artwork with geometric SVG placeholders and retains software-only license exclusions. No anime artwork is conveyed. Preserve relative assets and no registry assumption.

See [release](RELEASE.md), [example](EXAMPLES.md), [testing](TESTING.md).
