# Notice Board: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 NOTICES.

Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Search filters text only, using lowercased literal substring without trim. Pin changes sorting, not identity: pinned rows then ascending IDs. Posting trims and rejects an empty entry silently; it does not clear the input. Removed records enter a last-in-first-out undo stack, retaining original ID and pin state, and may still be hidden by the current query after restore. Summary counts visible filtered notices rather than total stored, and redraw rebuilds row controls without explicit focus restoration. No public posting or synchronization occurs.

### Input targets

- `#entry` — input ; declared attributes {"maxlength": "80", "value": "Friendly match Friday"}
- `#post` — button ; declared attributes {}
- `#query` — input search; declared attributes {"type": "search"}
- `#undo` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#notices` (div)
- `#status` (p)

Fictional local notices only; no network posting or data persistence. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
