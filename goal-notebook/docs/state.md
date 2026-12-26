# Goal Notebook: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Done begins3, target rounds/clamps1–50 and done clips if target decreases. Native plus/minus disable at target/zero; percentage rounds nearest integer.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 100% COMPLETE.

Set target4 then plus for100% COMPLETE; plus disables. Minus gives75%; reset gives zero. Lower target check clipping.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Target is rounded then clamped to 1–50 for the effective model; blank, zero or nonnumeric input maps to one. Existing done value clamps downward immediately when target decreases and is not restored by increasing target. The original input may still display an out-of-bounds value because the effective target is calculated separately. Plus and minus are disabled at boundaries but their handlers assume ordinary enabled use. Reset sets done to zero while keeping target.

### Input targets

- `#target` — input number; declared attributes {"type": "number", "min": "1", "max": "50", "value": "12"}
- `#plus` — button ; declared attributes {}
- `#minus` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#pages` (div)
- `#reading` (strong)
- `#progress` (progress)
- `#status` (p)

Fictional pages only; no external goals or personal profile. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
