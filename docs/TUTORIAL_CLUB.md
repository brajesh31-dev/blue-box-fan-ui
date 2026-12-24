# Club planning, records and creative workshop

Use model time, local set and array state, arithmetic, CSS and safe SVG projection to illustrate state transitions. These are fictional local records, not actual attendance or venue management. Compare model output after each input.

## Court Positions

Taiki begins cell1 and Kyo cell9. Selected player may move to open cell or own cell; overlap rejected. Swap exchanges positions.

**Practice:** Select default Taiki, activate Cell 5 Open, inspect fifth button text Taiki. Swap and fifth becomes Kyo; Reset restores endpoints.

**Accessibility:** Nine actual native cell buttons use names including number and occupant; selected player via select. Inspect focus after dynamic redraw.

**Boundary:** Decorative nine-cell model, no real positioning or coaching. Review [source guide](../court-positions/README.md), [fixture](../court-positions/examples/scenario.json) and [actual selector contract](../court-positions/API.md).

## Shot Chart

Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt.

**Practice:** Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%.

**Accessibility:** Zone buttons have stable accessible names and text counts; type selector and undo are native.

**Boundary:** Explicit local shot-chart.json, no real performance evaluation or coaching. Review [source guide](../shot-chart/README.md), [fixture](../shot-chart/examples/scenario.json) and [actual selector contract](../shot-chart/API.md).

## Lap Clock

Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all.

**Practice:** Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval.

**Accessibility:** Start/Pause/Lap native controls expose disabled boundaries; readable clock and split list. Timer text refreshes around every 80 ms.

**Boundary:** Local toy stopwatch only, no medical/timing authority or audio. Review [source guide](../lap-clock/README.md), [fixture](../lap-clock/examples/scenario.json) and [actual selector contract](../lap-clock/API.md).

## Rally Sequence

An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent.

**Practice:** Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array.

**Accessibility:** Buttons for labels are native, ordered list indicates each player/shot. Undo disables when empty.

**Boundary:** Explicit rally.json, no athletic technique or playbook guidance. Review [source guide](../rally-sequence/README.md), [fixture](../rally-sequence/examples/scenario.json) and [actual selector contract](../rally-sequence/API.md).

## Shot Tally

Integer attempts 0–1000 and made 0–attempts. Invalid values produce Invalid and zero-width fill; zero attempts shows em dash instead of dividing by zero.

**Practice:** Default20 attempts12 made gives60.0%; set made25 to see Invalid. Reset restores 60.0%; set zero made/attempts to see em dash.

**Accessibility:** Numeric labels and textual invalid feedback supplement percentage bar; native range enforcement is not the only validation.

**Boundary:** Fictional arithmetic only; no personal performance monitoring or medical advice. Review [source guide](../shot-tally/README.md), [fixture](../shot-tally/examples/scenario.json) and [actual selector contract](../shot-tally/API.md).

## Event Ticket

Title, date and row update plain SVG text; no unique token or validation against real seats. Export serializes exact local ticket artwork.

**Practice:** Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match.

**Accessibility:** Native text/date/select labels; SVG ticket conveys readable event/date/seat text. Review print contrast manually.

**Boundary:** Explicit local event-ticket.svg, not a valid admission credential or purchase. Review [source guide](../event-ticket/README.md), [fixture](../event-ticket/examples/scenario.json) and [actual selector contract](../event-ticket/API.md).

## Goal Notebook

Done begins3, target rounds/clamps1–50 and done clips if target decreases. Native plus/minus disable at target/zero; percentage rounds nearest integer.

**Practice:** Set target4 then plus for100% COMPLETE; plus disables. Minus gives75%; reset gives zero. Lower target check clipping.

**Accessibility:** Text reading, percentage and native progress element communicate progress independently of checkmark visuals.

**Boundary:** Fictional pages only; no external goals or personal profile. Review [source guide](../goal-notebook/README.md), [fixture](../goal-notebook/examples/scenario.json) and [actual selector contract](../goal-notebook/API.md).

## Attendance Sheet

Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states.

**Practice:** Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked.

**Accessibility:** Each button includes current name/state; counts are text. Inspect keyboard focus after dynamic redraw.

**Boundary:** Local attendance.csv contains fictional names only; do not use actual student information. Review [source guide](../attendance-sheet/README.md), [fixture](../attendance-sheet/examples/scenario.json) and [actual selector contract](../attendance-sheet/API.md).

## Gym Allocation

Six blocks start empty; selected club can occupy at most three of six. Clicking occupied block releases it regardless of current club selection.

**Practice:** Allocate first three blocks to default Badminton, attempt Block4 (limit message), then release Block1 to yield 2/6 USED.

**Accessibility:** Each native button accessible name states block and club/Open; read textual limit and available count.

**Boundary:** Fictional court blocks; no actual booking, venue operation or safety assessment. Review [source guide](../gym-allocation/README.md), [fixture](../gym-allocation/examples/scenario.json) and [actual selector contract](../gym-allocation/API.md).

## Shuttle Stock

Initial25 units; adding tube adds12 and can reach120 max; remove subtracts1; snapshot history restores prior count. Display full tubes floor(n/12), loose n mod12.

**Practice:** Add tube to37; use one to36, three tubes zero loose; Undo restores37 and one loose. Reset returns25.

**Accessibility:** Buttons disable at empty/add cap and undo without history; text count conveys stock beyond tiny visual dots.

**Boundary:** Local arithmetic only, no inventory purchase. Review [source guide](../shuttle-stock/README.md), [fixture](../shuttle-stock/examples/scenario.json) and [actual selector contract](../shuttle-stock/API.md).

## Jersey Studio

Color select controls SVG fill, initials are plain text and numeric number rounds/clamps0–99. Download serializes jersey SVG.

**Practice:** Set number24 and navy color; number displays24, shirt fill #153451; export contains24.

**Accessibility:** Native labels and text number/initials; inspect legibility on selected color without assuming contrast certification.

**Boundary:** User-triggered jersey.svg, no actual clothing purchase or official logo. Review [source guide](../jersey-studio/README.md), [fixture](../jersey-studio/examples/scenario.json) and [actual selector contract](../jersey-studio/API.md).

## Match Comparison

Each comma-separated list contains up to12 unsigned integers0–100. Totals and point margin derive from valid lists; invalid input clears graph and shows prompt.

**Practice:** Default Home +5; Swap teams gives Away +5. Set Home oops to inspect Enter 1–12 scores, 0–100.; valid restore recalculates.

**Accessibility:** Native text fields, labeled summary and margin; invalid output text, not just absent graph.

**Boundary:** Fictional score comparison, no prediction, betting or coaching. Review [source guide](../match-comparison/README.md), [fixture](../match-comparison/examples/scenario.json) and [actual selector contract](../match-comparison/API.md).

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

## Notice Board

Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state.

**Practice:** Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two.

**Accessibility:** Native text/search fields, accessible Pin/Remove IDs and aria-pressed; count and readable notice text. Dynamic rows may change focus.

**Boundary:** Fictional local notices only; no network posting or data persistence. Review [source guide](../notice-board/README.md), [fixture](../notice-board/examples/scenario.json) and [actual selector contract](../notice-board/API.md).
