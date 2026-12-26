# Blue Box Fan UI — After-School Club Desk

![Original unofficial illustrated school gym cover](art/gym-cover.webp)

**25 independently functioning browser controls · 26 original generated fan-inspired illustrations · static local software with no runtime dependencies**

[Live gallery](https://brajesh31-dev.github.io/blue-box-fan-ui/) · [Source repository](https://github.com/brajesh31-dev/blue-box-fan-ui)

This unofficial collection presents an after-school club desk: cobalt gym-floor lines, navy scoreboards, light-blue panels, warm paper stationery, and original generated school-sports scenes. The six chapter families connect Match records, Match logistics, Court geometry, Club planning, Design desk and School life. A scoreboard counts fictional points using explicit constraints, a court diagram changes marker locations, and a printed notice reflects local text and color. The illustration establishes scene context; each actual model remains independently usable. The controls run as native HTML, CSS and JavaScript with no runtime dependencies. This is a fictional school club model, not real coaching, medical, safety, venue booking or score reporting.

The underlying anime property and character names remain with their rights holders. The MIT license covers the original software only, not fan-inspired illustration or underlying IP. Neither this repository nor its package names implies affiliation or endorsement.

## Contents

- [Explore the after-school club](#explore-the-after-school-club)
- [Run locally and integrate](#run-locally-and-integrate)
- [Installation and distribution editions](#installation-and-distribution-editions)
- [Component catalog](#component-catalog)
- [Practical integration and state ownership](#practical-integration-and-state-ownership)
- [Architecture and verification](#architecture-and-verification)
- [Accessibility and design](#accessibility-and-design)
- [Security and release boundaries](#security-and-release-boundaries)
- [Search discovery, social previews and deployment metadata](#search-discovery-social-previews-and-deployment-metadata)
- [Original-code consumer boundary](#original-code-consumer-boundary)
- [Developer documentation](#developer-documentation)

## Explore the after-school club

![Original illustrated badminton scoreboard scene](badminton-score/assets/badminton-score.webp)

Begin with **Badminton Score**, a compact local scoreboard with history. Both sides start at zero. A player wins the sample game at 21 with a two-point lead, or at 30 with any lead. Award Taiki 21 consecutive points and the winner text appears, with score buttons disabled. Undo restores 20:0, and then adding Visitor points can reach deuce without confusing the current score with the original event history. At 29:29, the next accepted point ends the model game at 30:29. Reset clears score and history. This is deliberately simplified demonstrative scoring, not an official match result.

The gallery groups 25 independent controls into actual chapters, with native category buttons, search text, counts, and same-origin embedded preview. Open Badminton Score and try the local fixture; then compare Basketball Scorebook, where total points derive from a chronological event ledger rather than a two-score snapshot. Court Positions separates selected player from cell occupant; a blocked overlap does not create a new state. Notice Board sorts pinned local rows and restores removed records with Undo. None of these models share an account or a persistent store across documents.

Original illustrations frame the live model but never act as input validation. The source is intended for learning local state, native form behavior, selection, arithmetic, constraint handling, SVG geometry, and explicit local export. Numerical examples are fictional scoring, inventory or decorative models; they are not coaching advice, real venue occupancy, safety, budgeting, gambling or booking instructions.

## Run locally and integrate

Clone the public repository or download its source archive. To use executable embedding examples, run a local static server restricted to loopback:

```sh
git clone https://github.com/brajesh31-dev/blue-box-fan-ui.git
cd blue-box-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ and select a chapter. Standalone component HTML can also be opened from disk. Fixture-backed examples need same-origin HTTP to load the local scenario JSON. Press Run sample when Ready appears; it applies native events into the actual component iframe and checks the specified live model. Reload panel before repeating. Each independent component provides a local operating guide, state contract, keyboard review, integration directions, design token inventory, QA check, API selector documentation and troubleshooting case.

## Installation and distribution editions

The existing illustrated source has all 25 independent native controls and 26 original gallery illustrations. Its private manifests describe a full-source archive, not an original-code-only redistribution permission. Source inspection and gallery viewing remain separate from registry packages.

The [historical public v0.1.0 release](https://github.com/brajesh31-dev/blue-box-fan-ui/releases/tag/v0.1.0) used neutral geometric SVG placeholders and HTML. All 25 standalone packages plus the umbrella were published at that version; the [historical publishing run](https://github.com/brajesh31-dev/blue-box-fan-ui/actions/runs/51743662480) verified archive integrity and public visibility was confirmed at publication. Preserve the tag, existing public versions and checksums. This recorded evidence does not prove verified v0.1.1 publication.

The verified v0.1.1 candidate differs deliberately: reviewed original JS/CSS runtime, audited existing type-only declarations, approved code-focused docs/license and required metadata. No HTML, original artwork, replacement SVG, gallery or examples. Six controls remain source-only due to named franchise records in existing JS: **Badminton Score, Court Positions, Doubles Pairing, Rally Sequence, Tournament Tree, Attendance Sheet**. The remaining 19 eligible controls plus umbrella (20 GitHub artifacts) passed exact content/rights review. All 25 source controls remain intact.

Public npm staging, registry polling, login and submission remain deferred. All 20 new GitHub Packages v0.1.1 versions are verified. A downloaded reviewed release archive may be inspected and installed into a clean consumer with scripts disabled:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use the exact archive from the [verified inventory](docs/STAGING-INVENTORY.md). To install the verified GitHub umbrella with proper registry authentication:

    npm install @brajesh31-dev/blue-box-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
 [Installation](docs/INSTALLATION.md), [package editions](docs/PACKAGES.md) and [release](docs/RELEASE.md) explain the distinction.

## Component catalog

| Chapter | Standalone control | Worked fixture output |
| --- | --- | --- |
| Match records | [Badminton Score](badminton-score/index.html) | Taiki wins |
| Match records | [Basketball Scorebook](basketball-scorebook/index.html) | 2 |
| Match logistics | [Serve Draw](serve-draw/index.html) | 1 DRAWS |
| Court geometry | [Line Call](line-call/index.html) | IN |
| Club planning | [Practice Calendar](practice-calendar/index.html) | 1/10 BOOKED |
| Club planning | [Kit Check](kit-check/index.html) | 1/5 CHECKED |
| Design desk | [Locker Label](locker-label/index.html) | 008 |
| Match logistics | [Tournament Tree](tournament-tree/index.html) | CHAMPION Taiki |
| Match logistics | [Doubles Pairing](doubles-pairing/index.html) | 1 PAIRS |
| School life | [School Bell](school-bell/index.html) | Break |
| Court geometry | [Court Positions](court-positions/index.html) | Taiki |
| Match records | [Shot Chart](shot-chart/index.html) | 1/2 made · 50.0% |
| Club planning | [Lap Clock](lap-clock/index.html) | 1 LAPS |
| Match records | [Rally Sequence](rally-sequence/index.html) | Visitor · Drop |
| Match records | [Shot Tally](shot-tally/index.html) | Invalid |
| Design desk | [Event Ticket](event-ticket/index.html) | B02 |
| School life | [Goal Notebook](goal-notebook/index.html) | 100% COMPLETE |
| Club planning | [Attendance Sheet](attendance-sheet/index.html) | 0 present · 1 absent |
| Club planning | [Gym Allocation](gym-allocation/index.html) | 2/6 USED |
| Club planning | [Shuttle Stock](shuttle-stock/index.html) | 37 shuttles |
| Design desk | [Jersey Studio](jersey-studio/index.html) | 24 |
| Match records | [Match Comparison](match-comparison/index.html) | Away +5 |
| Design desk | [Photo Layout](photo-layout/index.html) | Gym friends |
| Design desk | [Club Poster](club-poster/index.html) | Welcome team |
| School life | [Notice Board](notice-board/index.html) | 1 NOTICES |


Each entry below links the illustration, actual standalone implementation, source-specific guide and executable example. Expected outcomes come from actual source and existing browser tests; static checks alone do not establish browser passing status. Candidate package identities are deferred, not executable registry install commands. Held controls retain complete source recipes for local use only.

### Match records

#### Badminton Score

<img src="badminton-score/assets/badminton-score.webp" width="225" alt="Original unofficial Badminton Score club scene">

Record a fictional simplified 21-point badminton game with deuce, 30-point cap and reversible scorekeeping. Two integer scores begin zero. A player wins at 21 with a two-point lead, or at 30 with any lead; both score buttons disable after a winner. History stores previous score pairs, not only event count. Award Taiki 21 consecutive points, verify Taiki wins and disabled point buttons. Undo restores 20:0, then award a point to Visitor to show game in progress; separate test reaches deuce and 30:29. Expected representative result: **Taiki wins**. No real match synchronization, official scoring certification or coaching advice.

[Standalone](badminton-score/index.html) · [Complete guide](badminton-score/README.md) · [Example](badminton-score/examples/index.html) · [API](badminton-score/API.md)

**Source-only (held): named character runtime records.**

#### Basketball Scorebook

<img src="basketball-scorebook/assets/basketball-scorebook.webp" width="225" alt="Original unofficial Basketball Scorebook club scene">

Track one, two and three-point baskets by team and retain an inspectable event ledger. An event array stores selected Home/Away and integer point values 1,2,3. Totals derive from event history; undo removes last event from either team. Click +3 Basket for Home, select Away then +2 Basket, inspect Home 3 and Away 2. Undo leaves Home 3 while Away returns zero. Expected representative result: **2**. No remote scoreboard or actual match record; in-memory only.

[Standalone](basketball-scorebook/index.html) · [Complete guide](basketball-scorebook/README.md) · [Example](basketball-scorebook/examples/index.html) · [API](basketball-scorebook/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-basketball-scorebook@0.1.1` (verified GitHub Packages).

#### Shot Chart

<img src="shot-chart/assets/shot-chart.webp" width="225" alt="Original unofficial Shot Chart club scene">

Plot fictional made and missed basketball attempts into court zones; calculate zone totals and export the attempt data. Attempt history stores one of six fixed zones and current Made/Missed selection. Zone counters and overall rate derive from array; undo removes last attempt. Click Paint at Made, change to Missed then click Paint again; output becomes 1/2 made · 50.0%. Undo gives 1/1 made · 100.0%. Expected representative result: **1/2 made · 50.0%**. Explicit local shot-chart.json, no real performance evaluation or coaching.

[Standalone](shot-chart/index.html) · [Complete guide](shot-chart/README.md) · [Example](shot-chart/examples/index.html) · [API](shot-chart/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-shot-chart@0.1.1` (verified GitHub Packages).

#### Rally Sequence

<img src="rally-sequence/assets/rally-sequence.webp" width="225" alt="Original unofficial Rally Sequence club scene">

Record an imagined sequence of rally shots, alternate player labels automatically, and undo or export the sequence. An array stores four allowed shot labels; player name alternates by index Taiki/Visitor. Undo removes last entry, leaving alternating sequence consistent. Choose Clear then Drop; second row says Visitor · Drop. Undo leaves a single Taiki · Clear; export reflects remaining array. Expected representative result: **Visitor · Drop**. Explicit rally.json, no athletic technique or playbook guidance.

[Standalone](rally-sequence/index.html) · [Complete guide](rally-sequence/README.md) · [Example](rally-sequence/examples/index.html) · [API](rally-sequence/API.md)

**Source-only (held): named character runtime records.**

#### Shot Tally

<img src="shot-tally/assets/shot-tally.webp" width="225" alt="Original unofficial Shot Tally club scene">

Enter sample attempts and successful shots to show exact percentage with a live bar and sensible validation. Integer attempts 0–1000 and made 0–attempts. Invalid values produce Invalid and zero-width fill; zero attempts shows em dash instead of dividing by zero. Default20 attempts12 made gives60.0%; set made25 to see Invalid. Reset restores 60.0%; set zero made/attempts to see em dash. Expected representative result: **Invalid**. Fictional arithmetic only; no personal performance monitoring or medical advice.

[Standalone](shot-tally/index.html) · [Complete guide](shot-tally/README.md) · [Example](shot-tally/examples/index.html) · [API](shot-tally/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-shot-tally@0.1.1` (verified GitHub Packages).

#### Match Comparison

<img src="match-comparison/assets/match-comparison.webp" width="225" alt="Original unofficial Match Comparison club scene">

Compare two fictional team score sequences side by side, with cumulative points and actual point differential. Each comma-separated list contains up to12 unsigned integers0–100. Totals and point margin derive from valid lists; invalid input clears graph and shows prompt. Default Home +5; Swap teams gives Away +5. Set Home oops to inspect Enter 1–12 scores, 0–100.; valid restore recalculates. Expected representative result: **Away +5**. Fictional score comparison, no prediction, betting or coaching.

[Standalone](match-comparison/index.html) · [Complete guide](match-comparison/README.md) · [Example](match-comparison/examples/index.html) · [API](match-comparison/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-match-comparison@0.1.1` (verified GitHub Packages).

### Match logistics

#### Serve Draw

<img src="serve-draw/assets/serve-draw.webp" width="225" alt="Original unofficial Serve Draw club scene">

Arrange a fair coin draw for fictional starting sides, keeping a reversible draw log. A local byte from crypto.getRandomValues modulo two selects Home or Away; history stores drawn side. The outcome is intentionally nondeterministic; initial coin displays question mark. Draw once to observe one entry, undo returns zero and question mark. A fixture checks count, not a chosen random side. Expected representative result: **1 DRAWS**. No gambling, stakes, bet, external service or real assignment.

[Standalone](serve-draw/index.html) · [Complete guide](serve-draw/README.md) · [Example](serve-draw/examples/index.html) · [API](serve-draw/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-serve-draw@0.1.1` (verified GitHub Packages).

#### Tournament Tree

<img src="tournament-tree/assets/tournament-tree.webp" width="225" alt="Original unofficial Tournament Tree club scene">

Choose semifinal winners and then the fictional final champion; resetting a semifinal invalidates its downstream result. Two semifinal choices unlock final choices. A change to either semifinal invalidates the old final champion; selecting same winner keeps it. Choose Taiki and Kyo, then Final Taiki to show CHAMPION Taiki. Change first semifinal to Riku to reopen bracket. Expected representative result: **CHAMPION Taiki**. Fictional bracket and roster only, no predictions or betting.

[Standalone](tournament-tree/index.html) · [Complete guide](tournament-tree/README.md) · [Example](tournament-tree/examples/index.html) · [API](tournament-tree/API.md)

**Source-only (held): named character runtime records.**

#### Doubles Pairing

<img src="doubles-pairing/assets/doubles-pairing.webp" width="225" alt="Original unofficial Doubles Pairing club scene">

Create two-person pairs from a fictional roster without duplicate player assignment. Six fixed names are filtered against all saved pairs; both selects contain available names. Same player is rejected. Release removes a pair and redraws options. Use default two names to create 1 PAIRS; available options drop from six to four. Release 1 restores six. Select same player and inspect rejection. Expected representative result: **1 PAIRS**. Fictional roster only; no personal data or actual participant assignment.

[Standalone](doubles-pairing/index.html) · [Complete guide](doubles-pairing/README.md) · [Example](doubles-pairing/examples/index.html) · [API](doubles-pairing/API.md)

**Source-only (held): named character runtime records.**

### Court geometry

#### Line Call

<img src="line-call/assets/line-call.webp" width="225" alt="Original unofficial Line Call club scene">

Plot a fictional shuttle on a simplified court and classify the landing against the marked rectangle, including the line. Range values set a dot coordinate; the sample rectangle includes x45–255 and y30–210 inclusive. The on-line button sets 45,120, which is IN. Move x to 20 to show OUT, then Place on line to show IN. The marker x coordinate is 45 and y120. Expected representative result: **IN**. Decorative geometric classification only, not real line judging or coaching.

[Standalone](line-call/index.html) · [Complete guide](line-call/README.md) · [Example](line-call/examples/index.html) · [API](line-call/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-line-call@0.1.1` (verified GitHub Packages).

#### Court Positions

<img src="court-positions/assets/court-positions.webp" width="225" alt="Original unofficial Court Positions club scene">

Choose a model player and move their marker among nine labeled court cells; prevent marker overlap. Taiki begins cell1 and Kyo cell9. Selected player may move to open cell or own cell; overlap rejected. Swap exchanges positions. Select default Taiki, activate Cell 5 Open, inspect fifth button text Taiki. Swap and fifth becomes Kyo; Reset restores endpoints. Expected representative result: **Taiki**. Decorative nine-cell model, no real positioning or coaching.

[Standalone](court-positions/index.html) · [Complete guide](court-positions/README.md) · [Example](court-positions/examples/index.html) · [API](court-positions/API.md)

**Source-only (held): named character runtime records.**

### Club planning

#### Practice Calendar

<img src="practice-calendar/assets/practice-calendar.webp" width="225" alt="Original unofficial Practice Calendar club scene">

Book fictional club sessions in a weekly grid, detecting duplicate slot reservations and allowing removal. Map keys combine five weekdays and two time slots, giving ten possible slots. Booking occupied key is rejected; occupied slot buttons remove only that entry. Select default Mon Morning Badminton and Book; 1/10 BOOKED. Book again to see duplicate message, then click occupied slot to return zero. Expected representative result: **1/10 BOOKED**. No actual calendar, notification or court reservation.

[Standalone](practice-calendar/index.html) · [Complete guide](practice-calendar/README.md) · [Example](practice-calendar/examples/index.html) · [API](practice-calendar/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-practice-calendar@0.1.1` (verified GitHub Packages).

#### Kit Check

<img src="kit-check/assets/kit-check.webp" width="225" alt="Original unofficial Kit Check club scene">

Check a fictional club kit inventory before a match and export the checked list. Five fixed item names form a set of selected values. Check all replaces set; Uncheck all clears it. Export contains ordered fixed item names and per-item checked booleans. Check Racket and read 1/5 CHECKED. Export checks Racket true; uncheck all returns zero. Check all gives five. Expected representative result: **1/5 CHECKED**. User-triggered local kit.json, no actual equipment safety certification.

[Standalone](kit-check/index.html) · [Complete guide](kit-check/README.md) · [Example](kit-check/examples/index.html) · [API](kit-check/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-kit-check@0.1.1` (verified GitHub Packages).

#### Lap Clock

<img src="lap-clock/assets/lap-clock.webp" width="225" alt="Original unofficial Lap Clock club scene">

Run a pausable local elapsed-time stopwatch and record lap splits for fictional club event timing. Elapsed milliseconds use performance.now, accumulated on pause. Running start and pause states are separate; each lap stores cumulative time and rows report differences. Reset clears all. Start, record one lap, pause: 1 LAPS and Lap disabled. Reset gives 0.0 s and zero laps; do not assert a fixed unpredictable interval. Expected representative result: **1 LAPS**. Local toy stopwatch only, no medical/timing authority or audio.

[Standalone](lap-clock/index.html) · [Complete guide](lap-clock/README.md) · [Example](lap-clock/examples/index.html) · [API](lap-clock/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-lap-clock@0.1.1` (verified GitHub Packages).

#### Attendance Sheet

<img src="attendance-sheet/assets/attendance-sheet.webp" width="225" alt="Original unofficial Attendance Sheet club scene">

Cycle each fictional club member between unmarked, present and absent, with totals and a CSV export. Five predefined names cycle Unmarked→Present→Absent→Unmarked independently. Counts derive from state; CSV lists all names and states. Activate Taiki · Unmarked then Taiki · Present; tally 0 present · 1 absent. Clear marks restores all unmarked. Expected representative result: **0 present · 1 absent**. Local attendance.csv contains fictional names only; do not use actual student information.

[Standalone](attendance-sheet/index.html) · [Complete guide](attendance-sheet/README.md) · [Example](attendance-sheet/examples/index.html) · [API](attendance-sheet/API.md)

**Source-only (held): named character runtime records.**

#### Gym Allocation

<img src="gym-allocation/assets/gym-allocation.webp" width="225" alt="Original unofficial Gym Allocation club scene">

Allocate two model clubs across six court blocks with a limited block allowance and release blocks by clicking. Six blocks start empty; selected club can occupy at most three of six. Clicking occupied block releases it regardless of current club selection. Allocate first three blocks to default Badminton, attempt Block4 (limit message), then release Block1 to yield 2/6 USED. Expected representative result: **2/6 USED**. Fictional court blocks; no actual booking, venue operation or safety assessment.

[Standalone](gym-allocation/index.html) · [Complete guide](gym-allocation/README.md) · [Example](gym-allocation/examples/index.html) · [API](gym-allocation/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-gym-allocation@0.1.1` (verified GitHub Packages).

#### Shuttle Stock

<img src="shuttle-stock/assets/shuttle-stock.webp" width="225" alt="Original unofficial Shuttle Stock club scene">

Manage sample shuttle stock as full tubes and loose units, with exact totals and stock limits. Initial25 units; adding tube adds12 and can reach120 max; remove subtracts1; snapshot history restores prior count. Display full tubes floor(n/12), loose n mod12. Add tube to37; use one to36, three tubes zero loose; Undo restores37 and one loose. Reset returns25. Expected representative result: **37 shuttles**. Local arithmetic only, no inventory purchase.

[Standalone](shuttle-stock/index.html) · [Complete guide](shuttle-stock/README.md) · [Example](shuttle-stock/examples/index.html) · [API](shuttle-stock/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-shuttle-stock@0.1.1` (verified GitHub Packages).

### Design desk

#### Locker Label

<img src="locker-label/assets/locker-label.webp" width="225" alt="Original unofficial Locker Label club scene">

Personalize and export a printable vector locker label with club, initials and number. Plain initials are uppercased, number rounded and clamped 1–999 then padded to three digits. Club changes fixed fill color. Export serializes local SVG. Type CH, number 8; number reads 008, and exported SVG contains CH. Switch club independently to see color and label change. Expected representative result: **008**. Explicit local locker.svg, no real locker assignment or external artwork.

[Standalone](locker-label/index.html) · [Complete guide](locker-label/README.md) · [Example](locker-label/examples/index.html) · [API](locker-label/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-locker-label@0.1.1` (verified GitHub Packages).

#### Event Ticket

<img src="event-ticket/assets/event-ticket.webp" width="225" alt="Original unofficial Event Ticket club scene">

Customize a fictional school sports event admission ticket and download its print-ready SVG. Title, date and row update plain SVG text; no unique token or validation against real seats. Export serializes exact local ticket artwork. Enter Blue Match and choose B02; SVG seat text B02; title changes independently and download includes Blue Match. Expected representative result: **B02**. Explicit local event-ticket.svg, not a valid admission credential or purchase.

[Standalone](event-ticket/index.html) · [Complete guide](event-ticket/README.md) · [Example](event-ticket/examples/index.html) · [API](event-ticket/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-event-ticket@0.1.1` (verified GitHub Packages).

#### Jersey Studio

<img src="jersey-studio/assets/jersey-studio.webp" width="225" alt="Original unofficial Jersey Studio club scene">

Personalize a fictional team jersey preview by color and number, then export the actual design. Color select controls SVG fill, initials are plain text and numeric number rounds/clamps0–99. Download serializes jersey SVG. Set number24 and navy color; number displays24, shirt fill #153451; export contains24. Expected representative result: **24**. User-triggered jersey.svg, no actual clothing purchase or official logo.

[Standalone](jersey-studio/index.html) · [Complete guide](jersey-studio/README.md) · [Example](jersey-studio/examples/index.html) · [API](jersey-studio/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-jersey-studio@0.1.1` (verified GitHub Packages).

#### Photo Layout

<img src="photo-layout/assets/photo-layout.webp" width="225" alt="Original unofficial Photo Layout club scene">

Create a fictional club photo-card layout with a live border, caption and actual SVG export referencing no external artwork. Plain caption text and predefined color update the SVG frame. The vector contains geometric design without external photo artwork. Set caption Gym friends and Lilac, observe text Gym friends and border fill #76557b. Download includes caption. Expected representative result: **Gym friends**. Local photo-layout.svg, no personal photo upload or transmission.

[Standalone](photo-layout/index.html) · [Complete guide](photo-layout/README.md) · [Example](photo-layout/examples/index.html) · [API](photo-layout/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-photo-layout@0.1.1` (verified GitHub Packages).

#### Club Poster

<img src="club-poster/assets/club-poster.webp" width="225" alt="Original unofficial Club Poster club scene">

Compose a fictional club announcement using headline, alignment and accent color controls, and export its exact text settings. Title, message, alignment and accent drive plain text and CSS. Export JSON includes title/body/align/accent exactly as current form values. Set title Welcome team and alignment center; heading text Welcome team, CSS center, JSON title same. Change message independently. Expected representative result: **Welcome team**. Explicit local poster.json, no actual school notice publication.

[Standalone](club-poster/index.html) · [Complete guide](club-poster/README.md) · [Example](club-poster/examples/index.html) · [API](club-poster/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-club-poster@0.1.1` (verified GitHub Packages).

### School life

#### School Bell

<img src="school-bell/assets/school-bell.webp" width="225" alt="Original unofficial School Bell club scene">

Move a simulated school clock and identify the class period or break from a fictional timetable. Sample intervals are half-open: time includes start, excludes end. Next moves to end of first period whose end exceeds current time. Outside all periods shows OFF TIMETABLE. Baseline 09:15 is Class 1; Next jumps to 09:20 and Break. Set 15:00 to see OFF TIMETABLE and disabled next. Expected representative result: **Break**. No real clock synchronization, audio bell, actual school timetable or alerts.

[Standalone](school-bell/index.html) · [Complete guide](school-bell/README.md) · [Example](school-bell/examples/index.html) · [API](school-bell/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-school-bell@0.1.1` (verified GitHub Packages).

#### Goal Notebook

<img src="goal-notebook/assets/goal-notebook.webp" width="225" alt="Original unofficial Goal Notebook club scene">

Set a fictional club notebook completion goal, add completed pages and visualize progress without exceeding the target. Done begins3, target rounds/clamps1–50 and done clips if target decreases. Native plus/minus disable at target/zero; percentage rounds nearest integer. Set target4 then plus for100% COMPLETE; plus disables. Minus gives75%; reset gives zero. Lower target check clipping. Expected representative result: **100% COMPLETE**. Fictional pages only; no external goals or personal profile.

[Standalone](goal-notebook/index.html) · [Complete guide](goal-notebook/README.md) · [Example](goal-notebook/examples/index.html) · [API](goal-notebook/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-goal-notebook@0.1.1` (verified GitHub Packages).

#### Notice Board

<img src="notice-board/assets/notice-board.webp" width="225" alt="Original unofficial Notice Board club scene">

Post and search fictional student club notices, pin important items, and remove them with undo. Initial notice id1, post increments monotonically with trimmed nonempty text. Search case-insensitive substring; pinned first then id. Remove history restores same item and pin state. Post default Friendly match Friday, pin id2, query Friday and inspect 1 NOTICES. Remove id2 then Undo restores, clear query shows two. Expected representative result: **1 NOTICES**. Fictional local notices only; no network posting or data persistence.

[Standalone](notice-board/index.html) · [Complete guide](notice-board/README.md) · [Example](notice-board/examples/index.html) · [API](notice-board/API.md)

Verified GitHub preview: `@brajesh31-dev/bluebox-notice-board@0.1.1` (verified GitHub Packages).

## Practical integration and state ownership

A score record is not a single shared store. Open two independent Badminton Score pages: each initially starts 0:0 with its own history. The maximum and winner logic live in the component closure, while the summary, individual score text and button disabled states form the observable contract. A user-directed Undo returns the last accepted score pair rather than "subtracting from whichever side is currently selected". In contrast, Basketball Scorebook stores team and point amount per event and recomputes its two totals by filtering the ledger.

For state indexed by identity, use the component's actual labels and selector guide. Practice Calendar uses a composite weekday/time key; changing the selected club does not override an occupied slot. Doubles Pairing derives available names from all saved pairs and rejects selecting a player twice. Court Positions tracks each model name and location independently; the cell label changes with its occupant. Gym Allocation has a three-block per club boundary even though available cells remain. These model rules explain why simply changing an input assignment without native events does not establish valid state.

Use a separate same-origin iframe for integration. Programmatic input should dispatch the correct native input or change event, while activation should use the real button. Start from a newly loaded document before applying an example, and compare the exact text target after a meaningful transition. The named fixture selectors correspond to actual dynamic buttons or labels. No browser model test should be reported as passed unless it really executes. The live source illustration and neutral code-only geometric edition preserve the same component model, but each edition needs independent browser verification because visual and asset behavior may differ.

For downloadable vector examples, preserve plain text insertion and fixed shapes. The SVG is a fictional label, jersey, ticket or layout, not official artwork or a real credential. CSV and JSON examples use local artificial records. Do not enter personal student data, real attendance or private club management details.

## Architecture and verification

Each component folder retains the original standalone HTML, stylesheet, script and illustration bytes. The script uses a local closure and the companion DOM, so the component itself is not a global framework API. The machine-readable catalog lists entrypoints, assets, packages, scenarios and tests. The new independent contracts capture source-declared control attributes and output selectors. New example fixtures specify concrete actions and exact expected text. Original browser tests and original runtime code remain unchanged.

For integration, retain relative paths and use a separate iframe:

```html
<iframe src="badminton-score/index.html" title="Badminton score demonstration"></iframe>
```

The gallery adjusts its actual preview height. An embedded instance is independent of other component documents. Do not inject multiple standalone scripts into one host DOM, because the IDs in each panel are intentionally local.

Verification commands are designed for the locked development runtime:

```sh
# Use an already available compatible Playwright/Chromium runtime
# Set PLAYWRIGHT_MODULE to the installed module path if needed
npm test
npm run test:docs
npm run test:security
npm run test:browser
npm run test:examples
npm run test:pack
```

The original actual browser suite tests 25 controls and gallery at 930, 390 and 320 CSS pixels. The independent example suite checks each real iframe at all three widths, including reduced motion. Static contracts and local package installation exercise file integrity, not runtime browser behavior. Historical neutral-edition and Pages tests have separate evidence scopes; neither proves the strict new candidate. If the locked browser cannot install or start, record this as a blocker; do not assume static assertions prove behavior or report browser tests as passed.

## Accessibility and design

Use native labels and visible focus rings. Textual status, counts, validation and disabled states must agree with the model; an illustration or color alone is not sufficient. At narrow widths inspect actual scroll width and image decode, including reduced-motion preference. Dynamic row or grid redraw can replace focused nodes; review those cases independently. The per-panel accessibility guides describe actual native controls, not a universal conformance claim. Color, markings and a scoreboard alone do not establish accessibility certification.

## Security and release boundaries

All production components are dependency-free and local. They do not send data externally, make payments, record actual competitions or perform real event booking. Some provide explicit offline JSON, CSV or SVG downloads. Never enter private data. Preserve the software-only license and original-code-only archive boundary; historical neutral v0.1.0 is separate.

The development-only browser runtime is locked and audited. Retain automated security alerts, legitimate security update proposals and private vulnerability reporting wherever available. The repository preference for a maintained main history is not a reason to weaken protections. The scheduled read-only audit complements, not replaces, real security remediation.

Historical v0.1.0 release and the 26 public packages were verified under the prior neutral HTML/art format. Preserve those artifacts. The source gallery Pages verification is separate from the strict original-code-only v0.1.1 candidate (19 runtimes plus umbrella; six named-character holds). Actual npm staging/polling/submission and new publication remain deferred. A future authorized release requires exact installed-runtime evidence; no artwork, markup or franchise data in candidate artifacts.

## Search discovery, social previews and deployment metadata

The illustrated [live gallery](https://brajesh31-dev.github.io/blue-box-fan-ui/) declares one canonical Pages URL, a plain-language description, and Open Graph/Twitter sharing fields. The preview image is the same original unofficial cover already loaded by the gallery. These fields describe the public gallery, not the neutral code-only package or the underlying anime property; they do not imply that search engines have indexed the page or ranked it.

The Pages build creates [sitemap.xml](https://brajesh31-dev.github.io/blue-box-fan-ui/sitemap.xml) using the machine-readable [component catalog](catalog.json) as its single source of truth. Its entries contain the root plus one URL per independently usable control. The build rejects invalid or duplicate slugs rather than silently emitting inconsistent URLs. When the collection expands, update the catalog as part of the same substantive component work rather than editing a second sitemap list. Existing artifact checks still exercise the actual interactive examples and preserve the gallery layout.

### Historical v0.1.0 release validation

1. Check that the live gallery exposes the canonical URL and the description reflects the actual component count.
2. Check the original cover loads and the Open Graph image points to that asset on the illustrated site.
3. Check that the sitemap has the root and exactly one entry per catalog component, and open representative component URLs.
4. Confirm browser, documentation, package, and security jobs passed before declaring the deployment updated.

The historical neutral stage removed illustrated site metadata and substituted neutral decoration. The strict verified v0.1.1 candidate has no gallery root, HTML, artwork, examples or SEO asset; preserve metadata in the original source only. Local packages need no search-index account, third-party tracker or external service. The repository About fields and topics use factual names and the live Pages URL; no search-engine submission or ranking claims are made. See [release instructions](docs/RELEASE.md) and [privacy notes](docs/PRIVACY.md).

## Original-code consumer boundary

The standalone native scripts do not expose framework imports, custom-element constructors or custom event detail APIs. Existing declaration files describe actual selector and fixture contracts, not exported runtime methods. A future approved original-code consumer must supply compatible host-owned markup and appropriately licensed visuals, maintain unique IDs and ensure stylesheet isolation. The source iframe is the existing independent-document model.

Source-only held controls preserve their real interaction and rich documentation; they are not in the verified package edition because their existing named franchise records are outside its reviewed rights scope. No held runtime is copied into the candidate umbrella. School Bell is a silent visual schedule: it compares fictional time slots and displays state, never produces or plays a sound. The existing sports models are abstract local records and geometry, not coaching, official scores, actual booking, gambling or real school safety services.

```mermaid
flowchart LR
  A[Gallery search and groups] --> B[Local chapter iframe]
  A --> C[Standalone document]
  B --> D[Native controls]
  C --> D
  D --> E[Independent fictional model]
  E --> F[Text, CSS or SVG feedback]
  E --> G[Authored local export]
  H[Source artwork] --> B
```

In the verified original-code gate, compare exact installed JS/CSS paths and bytes to approved source and retain existing audited declaration files. Use separately authorized compatible source markup/art as local browser fixtures outside the package; reject source-runtime fallback. Historical v0.1.0 neutral-art archive evidence, full illustrated source/browser verification and verified v0.1.1 installed artifact checks remain separate. Actual npm staging and registry submission are deferred; no new publication is claimed.

## Developer documentation

- [Design handbook](DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Theme customization](docs/THEME.md)
- [Architecture](docs/ARCHITECTURE.md) · [Examples](docs/EXAMPLES.md) · [Match records tutorial](docs/TUTORIAL_MATCH.md) · [Club planning and craft workshop](docs/TUTORIAL_CLUB.md)
- [Installation](docs/INSTALLATION.md) · [Package editions](docs/PACKAGES.md) · [Testing](docs/TESTING.md) · [Performance](docs/PERFORMANCE.md) · [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Privacy](docs/PRIVACY.md) · [Threat model](docs/THREAT_MODEL.md) · [Security](SECURITY.md) · [Dependency policy](docs/DEPENDENCIES.md)
- [Release](docs/RELEASE.md) · [Maintenance](docs/MAINTAINERS.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md) · [Notice](NOTICE.md)

## Original-code archive preparation

The 19 independently eligible original JS/CSS controls and exact audited existing type declarations passed original-code review. Six controls with named franchise identities remain in the illustrated source, excluded from the new code-only preview. Across three destination scopes, all 60 archives including umbrella variants installed offline with 342 exact original JS/CSS/type byte comparisons, 516 export resolutions and 123 deterministic replay files verified. See [source audit](tools/source-audit.json), [package editions](docs/PACKAGES.md), and [release process](docs/RELEASE.md). School Bell remains a silent visual timetable control; no audio is produced. Public npm submissions are deferred.

## Verified v0.1.1 distribution

The [distribution inventory](docs/STAGING-INVENTORY.md) records 20 verified public GitHub Packages versions, 20 named releases, all 60 matched attachments and 40 offline-ready public npm scope archives not submitted. All 26 earlier v0.1.0 versions and the historical umbrella release remain intact. All 51 canonical live URLs passed.
