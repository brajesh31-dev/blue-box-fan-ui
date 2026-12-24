# Notice Board: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#entry` — input ; declared attributes {"maxlength": "80", "value": "Friendly match Friday"}
- `#post` — button ; declared attributes {}
- `#query` — input search; declared attributes {"type": "search"}
- `#undo` — button ; declared attributes {}

- `#summary` (span)
- `#notices` (div)
- `#status` (p)

## Model and exact expected fixture

Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state.

Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

`#summary` should read 1 NOTICES after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local notices only; no network posting or data persistence.

Accessibility: Native text/search fields, accessible Pin/Remove IDs and aria-pressed; count and readable notice text. Dynamic rows may change focus.
