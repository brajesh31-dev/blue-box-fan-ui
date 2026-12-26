# Rally Sequence: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#rally li:nth-child(2)` and value Visitor · Drop.

Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Reset empties the sequence, whereas Undo removes the latest item only and is disabled when empty. Save is available even for an empty list, serializes the current ordered array and assigns the alternating player label again from its index. It is no recording, match scoring or coaching service. The actual runtime contains a named franchise character, so this source panel is held from the proposed new code-only release.

### Input targets

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#rally` (ol)
- `#status` (p)

Explicit rally.json, no athletic technique or playbook guidance. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
