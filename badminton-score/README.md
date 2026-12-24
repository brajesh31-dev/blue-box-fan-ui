# Badminton Score

![Original unofficial Badminton Score illustration](assets/badminton-score.webp)

Record a fictional simplified 21-point badminton game with deuce, 30-point cap and reversible scorekeeping.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

## Worked practice

Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

The independently executable example applies this sample from a fresh document:

1. Click `#pa`.
2. Click `#pa`.
3. Click `#pa`.
4. Click `#pa`.
5. Click `#pa`.
6. Click `#pa`.
7. Click `#pa`.
8. Click `#pa`.
9. Click `#pa`.
10. Click `#pa`.
11. Click `#pa`.
12. Click `#pa`.
13. Click `#pa`.
14. Click `#pa`.
15. Click `#pa`.
16. Click `#pa`.
17. Click `#pa`.
18. Click `#pa`.
19. Click `#pa`.
20. Click `#pa`.
21. Click `#pa`.

Expected output: **Taiki wins** from `#result`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.

No real match synchronization, official scoring certification or coaching advice. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `badminton-score/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./badminton-score --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-badminton-score-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/bluebox-badminton-score@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
