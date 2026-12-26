# Locker Label

![Original unofficial Locker Label illustration](assets/locker-label.webp)

Personalize and export a printable vector locker label with club, initials and number.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG.

## Actual state boundary

Initials input is uppercased using JS string transformation, not identity verification. Number is rounded, clamped1–999, then padded three; empty or invalid numeric coercion falls back1. Club controls text and one of two fixed fills. Local locker.svg serializes current original generated vector, no printer/locker credential or allocation.

## Worked practice

Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

The independently executable example applies this sample from a fresh document:

1. Value `#name` with value `CH`.
2. Value `#num` with value `8`.

Expected output: **008** from `#number`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native labels and number limits; text remains visible in vector irrespective of color; no reliance on color alone.

Explicit local locker.svg, no real locker assignment or external artwork. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `locker-label/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./locker-label --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-locker-label-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 preview contains exact eligible original JS/CSS and vetted existing type-only DOM declarations, package metadata and original-software notices. It omits HTML, source illustrations, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized markup; declarations describe native selectors, not runtime module exports.

After actual verified v0.1.1 GitHub Packages publication/visibility and registry authentication, use this conditional coordinate:

```sh
npm install @brajesh31-dev/bluebox-locker-label@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of current v0.1.1 availability. Public npm submission is deferred.
