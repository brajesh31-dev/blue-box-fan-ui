# Verification methods and honest evidence

Run static contract, security, document link and offline package checks independently. Use an available compatible integrity-locked development browser shell. Historical source, neutral and built-artifact tests differ from the proposed installed-runtime candidate. If the shell is unavailable, document blocker and keep deployment held until CI verifies. No fabricated pass or weakened test.

## Badminton Score

Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count.

**Practice:** Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29.

**Accessibility:** Score and winner are textual output. Native buttons disable after the sample game; Undo remains usable when history exists.

**Boundary:** No real match synchronization, official scoring certification or coaching advice. Review [source guide](../badminton-score/README.md), [fixture](../badminton-score/examples/scenario.json) and [actual selector contract](../badminton-score/API.md).

## Practice Calendar

Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry.

**Practice:** Select default Mon Morning Badminton and Book; 1/10 BOOKED. Book again to see duplicate message, then click occupied slot to return zero.

**Accessibility:** Day/time/club native selects; slot buttons are accessible named and disabled while open because only occupied slots can be removed.

**Boundary:** No actual calendar, notification or court reservation. Review [source guide](../practice-calendar/README.md), [fixture](../practice-calendar/examples/scenario.json) and [actual selector contract](../practice-calendar/API.md).

## Doubles Pairing

Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options.

**Practice:** Use default two names to create 1 PAIRS; available options drop from six to four. Release 1 restores six. Select same player and inspect rejection.

**Accessibility:** Native selects use visible names, pair control disables below two available; release is labeled by pair order.

**Boundary:** Fictional roster only; no personal data or actual participant assignment. Review [source guide](../doubles-pairing/README.md), [fixture](../doubles-pairing/examples/scenario.json) and [actual selector contract](../doubles-pairing/API.md).

## Lap Clock

Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

**Practice:** Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

**Accessibility:** Start/Pause/Lap native controls expose disabled boundaries; readable clock and split list. Timer text refreshes around every 80 ms.

**Boundary:** Local toy stopwatch only, no medical/timing authority or audio. Review [source guide](../lap-clock/README.md), [fixture](../lap-clock/examples/scenario.json) and [actual selector contract](../lap-clock/API.md).

## Goal Notebook

Done begins3, target rounds/clamps1–50 and done clips if target decreases. Native plus/minus disable at target/zero; percentage rounds nearest integer.

**Practice:** Set target4 then plus for100% COMPLETE; plus disables. Minus gives75%; reset gives zero. Lower target check clipping.

**Accessibility:** Text reading, percentage and native progress element communicate progress independently of checkmark visuals.

**Boundary:** Fictional pages only; no external goals or personal profile. Review [source guide](../goal-notebook/README.md), [fixture](../goal-notebook/examples/scenario.json) and [actual selector contract](../goal-notebook/API.md).

## Jersey Studio

Color select controls SVG fill, initials are plain text and numeric number rounds/clamps0–99. Download serializes jersey SVG.

**Practice:** Set number24 and navy color; number displays24, shirt fill #153451; export contains24.

**Accessibility:** Native labels and text number/initials; inspect legibility on selected color without assuming contrast certification.

**Boundary:** User-triggered jersey.svg, no actual clothing purchase or official logo. Review [source guide](../jersey-studio/README.md), [fixture](../jersey-studio/examples/scenario.json) and [actual selector contract](../jersey-studio/API.md).

## Notice Board

Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state.

**Practice:** Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

**Accessibility:** Native text/search fields, accessible Pin/Remove IDs and aria-pressed; count and readable notice text. Dynamic rows may change focus.

**Boundary:** Fictional local notices only; no network posting or data persistence. Review [source guide](../notice-board/README.md), [fixture](../notice-board/examples/scenario.json) and [actual selector contract](../notice-board/API.md).


## Deferred original-code verification

Six named-character runtimes (Badminton Score, Court Positions, Doubles Pairing, Rally Sequence, Tournament Tree, Attendance Sheet) are source-only. Verified v0.1.1 19 eligible original-code controls and umbrella passed audit of exact JS/CSS and existing type declarations, approved docs/license/metadata, no markup/art/neutral SVG/examples. Native actions must be tested from installed runtime paths, inspecting exact browser response bytes with separate authorized fixture HTML/art and rejecting source fallback. School Bell stays silent visual schedule. Historical v0.1.0 neutral tests do not establish candidate readiness; actual staging/registry submission deferred.

The verified exact installed individual and umbrella tests passed 114 browser cases (57 per mode), with 228 actual installed JS/CSS response comparisons. School Bell is silent. See [distribution inventory](STAGING-INVENTORY.md).
