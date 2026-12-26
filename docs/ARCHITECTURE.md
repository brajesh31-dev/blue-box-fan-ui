# Independent DOM architecture

The gallery catalog is an ordered list and same-origin iframe. Every standalone page owns its own stylesheet, local JS closure, one decorative image, manifest and newly added fixture/contract. Do not mix IDs from multiple widgets in a single document. The new example host dispatches actual native changes, not a substitute model.

## Badminton Score

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

**Practice:** Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

**Accessibility:** Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.

**Boundary:** No real match synchronization, official scoring certification or coaching advice. Review [source guide](../badminton-score/README.md), [fixture](../badminton-score/examples/scenario.json) and [actual selector contract](../badminton-score/API.md).

## Line Call

Range values set a dot coordinate; the sample rectangle includes x45–255 and y30–210 inclusive. The on-line button sets 45,120, which is IN.

**Practice:** Move x to 20 to show OUT, then Place on line to show IN. The marker x coordinate is 45 and y120.

**Accessibility:** Native ranges and explicit IN/OUT text complement the model SVG; adjust each range with keyboard.

**Boundary:** Decorative geometric classification only, not real line judging or coaching. Review [source guide](../line-call/README.md), [fixture](../line-call/examples/scenario.json) and [actual selector contract](../line-call/API.md).

## Locker Label

Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG.

**Practice:** Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change.

**Accessibility:** Native labels and number limits; text remains visible in vector irrespective of color; no reliance on color alone.

**Boundary:** Explicit local locker.svg, no real locker assignment or external artwork. Review [source guide](../locker-label/README.md), [fixture](../locker-label/examples/scenario.json) and [actual selector contract](../locker-label/API.md).

## School Bell

Sample intervals are half-open: time includes start, excludes end. Next moves to end of first period whose end exceeds current time. Outside all periods shows OFF TIMETABLE.

**Practice:** Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next.

**Accessibility:** Native time input and text current period, active timetable rows, and disabled advance state.

**Boundary:** No real clock synchronization, audio bell, actual school timetable or alerts. Review [source guide](../school-bell/README.md), [fixture](../school-bell/examples/scenario.json) and [actual selector contract](../school-bell/API.md).

## Lap Clock

Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

**Practice:** Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

**Accessibility:** Start/Pause/Lap native controls expose disabled boundaries; readable clock and split list. Timer text refreshes around every 80 ms.

**Boundary:** Local toy stopwatch only, no medical/timing authority or audio. Review [source guide](../lap-clock/README.md), [fixture](../lap-clock/examples/scenario.json) and [actual selector contract](../lap-clock/API.md).

## Event Ticket

Title, date and row update plain SVG text; no unique token or validation against real seats. Export serializes exact local ticket artwork.

**Practice:** Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match.

**Accessibility:** Native text/date/select labels; SVG ticket conveys readable event/date/seat text. Review print contrast manually.

**Boundary:** Explicit local event-ticket.svg, not a valid admission credential or purchase. Review [source guide](../event-ticket/README.md), [fixture](../event-ticket/examples/scenario.json) and [actual selector contract](../event-ticket/API.md).

## Gym Allocation

Six blocks start empty; selected club can occupy at most three of six. Clicking occupied block releases it regardless of current club selection.

**Practice:** Allocate first three blocks to default Badminton, attempt Block4 (limit message), then release Block1 to yield 2/6 USED.

**Accessibility:** Each native button accessible name states block and club/Open; read textual limit and available count.

**Boundary:** Fictional court blocks; no actual booking, venue operation or safety assessment. Review [source guide](../gym-allocation/README.md), [fixture](../gym-allocation/examples/scenario.json) and [actual selector contract](../gym-allocation/API.md).

## Match Comparison

Each comma-separated list contains up to12 unsigned integers0–100. Totals and point margin derive from valid lists; invalid input clears graph and shows prompt.

**Practice:** Default Home +5; Swap teams gives Away +5. Set Home oops to inspect Enter 1–12 scores, 0–100.; valid restore recalculates.

**Accessibility:** Native text fields, labeled summary and margin; invalid output text, not just absent graph.

**Boundary:** Fictional score comparison, no prediction, betting or coaching. Review [source guide](../match-comparison/README.md), [fixture](../match-comparison/examples/scenario.json) and [actual selector contract](../match-comparison/API.md).

## Notice Board

Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state.

**Practice:** Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

**Accessibility:** Native text/search fields, accessible Pin/Remove IDs and aria-pressed; count and readable notice text. Dynamic rows may change focus.

**Boundary:** Fictional local notices only; no network posting or data persistence. Review [source guide](../notice-board/README.md), [fixture](../notice-board/examples/scenario.json) and [actual selector contract](../notice-board/API.md).


## Original-code consumer boundary

Source-side types describe real selectors and fixtures, not runtime exports or custom event APIs. Six named-character controls remain source-only, while proposed other 19 native candidate runtimes have no HTML or art. A host supplies compatible markup and assets with unique native IDs. Source fixture markup is separate from candidate contents and installed-byte provenance must be verified independently. School Bell is silent visual scheduling UI.
