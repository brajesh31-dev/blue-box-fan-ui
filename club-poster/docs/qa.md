# Club Poster: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#heading` → **Welcome team** after the actions below.

1. Value `#title` with value `Welcome team`.
2. Value `#align` with value `center`.

### Additional manual boundary case

Set title Welcome team and alignment center; heading text Welcome team, CSS center, JSON title same. Change message independently.

Title, message, alignment and accent drive plain text and CSS. Export JSON includes title/body/align/accent exactly as current form values.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native inputs/selects and text heading/body; review reflow and readability manually.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
