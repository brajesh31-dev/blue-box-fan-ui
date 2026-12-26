# Badminton Score

![Original unofficial Badminton Score illustration](assets/badminton-score.webp)

Record a fictional simplified 21-point badminton game with deuce, 30-point cap and reversible scorekeeping.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

## Actual state boundary

Normal scoring starts at zero and halts on first winner through native disabled buttons plus winner guard. At 20–20 extended play continues, and at 29–29 the next point reaches30 and wins. Reset clears scores and undo stack, not an undoable edit. Undo after win restores earlier pair and re-enables scoring. This named model stays source-only, not official rules certification or real competition.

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

Open `badminton-score/examples/index.html` in that origin. To pack from an illustrated source checkout and install the historical local source archive offline (not the new code-only preview):

```sh
npm pack ./badminton-score --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bluebox-badminton-score-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Exact source scoring JS identifies a named franchise player in winner output. Held from v0.1.1 original-code-only preview. Existing illustrated source and historical v0.1.0 artifacts remain unchanged. No new v0.1.1 installation command for this held chapter. Preserve source identities and artwork without rewriting to evade the hold; public npm submission remains deferred.
