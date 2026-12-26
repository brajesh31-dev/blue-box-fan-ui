# Shot Chart: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

The expected independent fixture result is 1/2 made · 50.0%; inspect `#rate` after native events. Model: Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. The verified v0.1.1 software-only preview omits HTML and artwork, including neutral replacements; test compatible authorized consumer markup and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Zone buttons have stable accessible names and text counts; type selector and undo are native.

**Local export limit:** Explicit local shot-chart.json, no real performance evaluation or coaching. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Each zone button records a selected Made/Missed attempt, counter rendered made/total while aria-label is only zone name (accessible name may not include visible count). Aggregate rate has one decimal only when attempts exist; empty displays 0/0 made. Undo pops latest attempt; no clear action. Local shot-chart.json contains all ordered {zone,kind} objects, not aggregate stats; no actual athlete tracking.
