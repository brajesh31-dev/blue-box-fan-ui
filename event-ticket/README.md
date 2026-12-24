# Event Ticket

![Original unofficial Event Ticket illustration](assets/event-ticket.webp)

Customize a fictional school sports event admission ticket and download its print-ready SVG.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Title, date and row update plain SVG text; no unique token or validation against real seats. Export serializes exact local ticket artwork.

## Worked practice

Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match.

The independently executable example applies this sample from a fresh document:

1. Value `#title` with value `Blue Match`.
2. Value `#row` with value `B02`.

Expected output: **B02** from `#seat`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native text/date/select labels; SVG ticket conveys readable event/date/seat text. Review print contrast manually.

Explicit local event-ticket.svg, not a valid admission credential or purchase. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `event-ticket/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./event-ticket --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-event-ticket-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-event-ticket@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
