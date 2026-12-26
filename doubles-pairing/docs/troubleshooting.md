# Doubles Pairing: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Use default two names to create 1 PAIRS; available options drop from six to four. Release 1 restores six. Select same player and inspect rejection.

The expected independent fixture result is 1 PAIRS; inspect `#summary` after native events. Model: Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. This chapter is held source-only from the v0.1.1 code-only preview. Do not remove labels, disabled states or focus outlines just to fit a layout. Native selects use visible names, pair control disables below two available; release is labeled by pair order.

**Local export limit:** Fictional roster only; no personal data or actual participant assignment. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Both selects are rebuilt from currently available fixed roster names after every successful pair or release. First defaults first available and second defaults next when possible; prior selection is not retained. Same-player selection rejected without mutation; a stale rejection message can persist after successful changes. Release indices reflect current rendered order. Named roster remains source-only.
