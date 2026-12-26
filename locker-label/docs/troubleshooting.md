# Locker Label: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

The expected independent fixture result is 008; inspect `#number` after native events. Model: Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for illustrated source, verify existing component WebP decode and actual scroll width. The proposed v0.1.1 software-only preview omits HTML and artwork, including neutral replacements; test compatible authorized consumer markup and actual CSS geometry. Do not remove labels, disabled states or focus outlines just to fit a layout. Native labels and number limits; text remains visible in vector irrespective of color; no reliance on color alone.

**Local export limit:** Explicit local locker.svg, no real locker assignment or external artwork. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

**Model-specific diagnosis:** Initials input is uppercased using JS string transformation, not identity verification. Number is rounded, clamped1–999, then padded three; empty or invalid numeric coercion falls back1. Club controls text and one of two fixed fills. Local locker.svg serializes current original generated vector, no printer/locker credential or allocation.
