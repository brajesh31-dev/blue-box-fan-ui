# Shot Tally: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Integer attempts 0–1000 and made 0–attempts. Invalid values produce Invalid and zero-width fill; zero attempts shows em dash instead of dividing by zero.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#pct` and value Invalid.

Default20 attempts12 made gives60.0%; set made25 to see Invalid. Reset restores 60.0%; set zero made/attempts to see em dash.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Both native numeric field strings must be nonempty; invalid entries reset the fill width to zero, set percentage to Invalid and show an explanatory ratio, but do not rewrite #summary. Therefore SAMPLE RECORD alone does not establish current validity. Zero attempts with zero made is valid and displays an em dash rather than a mathematical percentage. The figure is an arithmetic fictional sample, not athletic performance assessment.

### Input targets

- `#attempts` — input number; declared attributes {"type": "number", "min": "0", "max": "1000", "value": "20"}
- `#made` — input number; declared attributes {"type": "number", "min": "0", "max": "1000", "value": "12"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#pct` (div)
- `#fill` (i)
- `#ratio` (p)
- `#status` (p)

Fictional arithmetic only; no personal performance monitoring or medical advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
