# Rally Sequence: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#rally li:nth-child(2)` → **Visitor · Drop** after the actions below.

1. Named `Clear`.
2. Named `Drop`.

### Additional manual boundary case

Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Buttons for labels are native, ordered list indicates each player/shot. Undo disables when empty.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
