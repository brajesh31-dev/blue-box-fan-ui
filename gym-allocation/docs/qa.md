# Gym Allocation: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **2/6 USED** after the actions below.

1. Named `Block 1 Open`.
2. Named `Block 2 Open`.
3. Named `Block 3 Open`.
4. Named `Block 4 Open`.
5. Named `Block 1 Badminton`.

### Additional manual boundary case

Allocate first three blocks to default Badminton, attempt Block4 (limit message), then release Block1 to yield 2/6 USED.

Six blocks start empty; selected club can occupy at most three of six. Clicking occupied block releases it regardless of current club selection.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Each native button accessible name states block and club/Open; read textual limit and available count.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
