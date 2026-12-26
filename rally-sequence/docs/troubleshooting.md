# Rally Sequence: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

The expected independent fixture result is Visitor · Drop; inspect `#rally li:nth-child(2)` after native events. Model: An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. This component is held from the proposed v0.1.1 code-only release because its runtime contains franchise character names. Do not remove labels, disabled states or focus outlines just to fit a layout. Buttons for labels are native, ordered list indicates each player/shot. Undo disables when empty.

**Local export limit:** Explicit rally.json, no athletic technique or playbook guidance. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
