# Local privacy and data handling

State is page-local and examples contain artificial records. Explicit JSON/CSV/SVG downloads belong to the user and are not uploads. Do not enter real personal data, account information or credentials. A host origin or extension may have its own permissions; these demos are not a secure vault.

## Kit Check

Five fixed item names form a set of selected values. Check all replaces set; Uncheck all clears it. Export contains ordered fixed item names and per-item checked booleans.

**Practice:** Check Racket and read 1/5 CHECKED. Export checks Racket true; uncheck all returns zero. Check all gives five.

**Accessibility:** Native labeled checkboxes redraw after selection; inspect focus after dynamic rebuild, and read count/progress text.

**Boundary:** User-triggered local kit.json, no actual equipment safety certification. Review [source guide](../kit-check/README.md), [fixture](../kit-check/examples/scenario.json) and [actual selector contract](../kit-check/API.md).

## Locker Label

Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG.

**Practice:** Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

**Accessibility:** Native labels and number limits; text remains visible in vector irrespective of color; no reliance on color alone.

**Boundary:** Explicit local locker.svg, no real locker assignment or external artwork. Review [source guide](../locker-label/README.md), [fixture](../locker-label/examples/scenario.json) and [actual selector contract](../locker-label/API.md).

## Shot Chart

Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt.

**Practice:** Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

**Accessibility:** Zone buttons have stable accessible names and text counts; type selector and undo are native.

**Boundary:** Explicit local shot-chart.json, no real performance evaluation or coaching. Review [source guide](../shot-chart/README.md), [fixture](../shot-chart/examples/scenario.json) and [actual selector contract](../shot-chart/API.md).

## Rally Sequence

An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent.

**Practice:** Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

**Accessibility:** Buttons for labels are native, ordered list indicates each player/shot. Undo disables when empty.

**Boundary:** Explicit rally.json, no athletic technique or playbook guidance. Review [source guide](../rally-sequence/README.md), [fixture](../rally-sequence/examples/scenario.json) and [actual selector contract](../rally-sequence/API.md).

## Event Ticket

Title, date and row update plain SVG text; no unique token or validation against real seats. Export serializes exact local ticket artwork.

**Practice:** Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match.

**Accessibility:** Native text/date/select labels; SVG ticket conveys readable event/date/seat text. Review print contrast manually.

**Boundary:** Explicit local event-ticket.svg, not a valid admission credential or purchase. Review [source guide](../event-ticket/README.md), [fixture](../event-ticket/examples/scenario.json) and [actual selector contract](../event-ticket/API.md).

## Attendance Sheet

Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

**Practice:** Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

**Accessibility:** Each button includes current name/state; counts are text. Inspect keyboard focus after dynamic redraw.

**Boundary:** Local attendance.csv contains fictional names only; do not use actual student information. Review [source guide](../attendance-sheet/README.md), [fixture](../attendance-sheet/examples/scenario.json) and [actual selector contract](../attendance-sheet/API.md).

## Jersey Studio

Color select controls SVG fill, initials are plain text and numeric number rounds/clamps0–99. Download serializes jersey SVG.

**Practice:** Set number24 and navy color; number displays24, shirt fill #153451; export contains24.

**Accessibility:** Native labels and text number/initials; inspect legibility on selected color without assuming contrast certification.

**Boundary:** User-triggered jersey.svg, no actual clothing purchase or official logo. Review [source guide](../jersey-studio/README.md), [fixture](../jersey-studio/examples/scenario.json) and [actual selector contract](../jersey-studio/API.md).

## Photo Layout

Plain caption text and predefined color update the SVG frame. The vector contains geometric design without external photo artwork.

**Practice:** Set caption Gym friends and Lilac, observe text Gym friends and border fill #76557b. Download includes caption.

**Accessibility:** Native text/select labels and visible caption, no dependency on externally fetched image.

**Boundary:** Local photo-layout.svg, no personal photo upload or transmission. Review [source guide](../photo-layout/README.md), [fixture](../photo-layout/examples/scenario.json) and [actual selector contract](../photo-layout/API.md).

## Club Poster

Title, message, alignment and accent drive plain text and CSS. Export JSON includes title/body/align/accent exactly as current form values.

**Practice:** Set title Welcome team and alignment center; heading text Welcome team, CSS center, JSON title same. Change message independently.

**Accessibility:** Native inputs/selects and text heading/body; review reflow and readability manually.

**Boundary:** Explicit local poster.json, no actual school notice publication. Review [source guide](../club-poster/README.md), [fixture](../club-poster/examples/scenario.json) and [actual selector contract](../club-poster/API.md).
