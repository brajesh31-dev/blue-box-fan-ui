# Match records, logistics and geometry workshop

These independent practice exercises demonstrate constrained scoring, reversible ledgers, local unbiased side draws, inclusive geometric boundaries, unique pairing and fictional slot keys. They are not official scoring, wager or real event management. Reload before repeating a case.

## Badminton Score

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

**Practice:** Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

**Accessibility:** Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.

**Boundary:** No real match synchronization, official scoring certification or coaching advice. Review [source guide](../badminton-score/README.md), [fixture](../badminton-score/examples/scenario.json) and [actual selector contract](../badminton-score/API.md).

## Basketball Scorebook

An event array stores selected Home/Away and integer point values 1,2,3. Totals derive from event history; undo removes last event from either team.

**Practice:** Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero.

**Accessibility:** The team select is native; score buttons display explicit point amounts. Event list and text totals supplement any visual scoreboard.

**Boundary:** No remote scoreboard or actual match record; in-memory only. Review [source guide](../basketball-scorebook/README.md), [fixture](../basketball-scorebook/examples/scenario.json) and [actual selector contract](../basketball-scorebook/API.md).

## Serve Draw

A local byte from crypto.getRandomValues modulo two selects Home or Away; history stores drawn side. The outcome is intentionally nondeterministic; initial coin displays question mark.

**Practice:** Draw once to observe one entry, undo returns zero and question mark. A fixture checks count, not a chosen random side.

**Accessibility:** Use native Draw/Undo/Clear; latest outcome and history are readable text; undo disables when empty.

**Boundary:** No gambling, stakes, bet, external service or real assignment. Review [source guide](../serve-draw/README.md), [fixture](../serve-draw/examples/scenario.json) and [actual selector contract](../serve-draw/API.md).

## Line Call

Range values set a dot coordinate; the sample rectangle includes x45–255 and y30–210 inclusive. The on-line button sets 45,120, which is IN.

**Practice:** Move x to 20 to show OUT, then Place on line to show IN. The marker x coordinate is 45 and y120.

**Accessibility:** Native ranges and explicit IN/OUT text complement the model SVG; adjust each range with keyboard.

**Boundary:** Decorative geometric classification only, not real line judging or coaching. Review [source guide](../line-call/README.md), [fixture](../line-call/examples/scenario.json) and [actual selector contract](../line-call/API.md).

## Practice Calendar

Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry.

**Practice:** Select default Mon Morning Badminton and Book; 1/10 BOOKED. Book again to see duplicate message, then click occupied slot to return zero.

**Accessibility:** Day/time/club native selects; slot buttons are accessible named and disabled while open because only occupied slots can be removed.

**Boundary:** No actual calendar, notification or court reservation. Review [source guide](../practice-calendar/README.md), [fixture](../practice-calendar/examples/scenario.json) and [actual selector contract](../practice-calendar/API.md).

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

## Tournament Tree

Two semifinal choices unlock final choices. A change to either semifinal invalidates the old final champion; selecting same winner keeps it.

**Practice:** Choose Taiki and Kyo, then Final Taiki to show CHAMPION Taiki. Change first semifinal to Riku to reopen bracket.

**Accessibility:** Buttons expose aria-pressed and readable semifinal/final labels; final choices absent until both semis selected.

**Boundary:** Fictional bracket and roster only, no predictions or betting. Review [source guide](../tournament-tree/README.md), [fixture](../tournament-tree/examples/scenario.json) and [actual selector contract](../tournament-tree/API.md).

## Doubles Pairing

Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

**Practice:** Use default two names to create 1 PAIRS; available options drop from six to four. Release 1 restores six. Select same player and inspect rejection.

**Accessibility:** Native selects use visible names, pair control disables below two available; release is labeled by pair order.

**Boundary:** Fictional roster only; no personal data or actual participant assignment. Review [source guide](../doubles-pairing/README.md), [fixture](../doubles-pairing/examples/scenario.json) and [actual selector contract](../doubles-pairing/API.md).

## School Bell

Sample intervals are half-open: time includes start, excludes end. Next moves to end of first period whose end exceeds current time. Outside all periods shows OFF TIMETABLE.

**Practice:** Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next.

**Accessibility:** Native time input and text current period, active timetable rows, and disabled advance state.

**Boundary:** No real clock synchronization, audio bell, actual school timetable or alerts. Review [source guide](../school-bell/README.md), [fixture](../school-bell/examples/scenario.json) and [actual selector contract](../school-bell/API.md).
