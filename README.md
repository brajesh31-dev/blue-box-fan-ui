# Blue Box / Ao no Hako – Unofficial Fan UI

25 independent functional school sports and school-life instruments. Inspired by Blue Box Season 2, ranked #2 on [Anime Corner Fall 2026 Week 11](https://animecorner.me/fall-2026-anime-rankings-week-11/) and #7 on the [December 20 Anime Trending chart](https://www.animetrending.com/charts/top-anime/2026-12-20/). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not coaching or medical advice.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Badminton Score](badminton-score/): Record a fictional simplified 21-point badminton game with deuce, 30-point cap and reversible scorekeeping.
- [Basketball Scorebook](basketball-scorebook/): Track one, two and three-point baskets by team and retain an inspectable event ledger.
- [Serve Draw](serve-draw/): Arrange a fair coin draw for fictional starting sides, keeping a reversible draw log.
- [Line Call](line-call/): Plot a fictional shuttle on a simplified court and classify the landing against the marked rectangle, including the line.
- [Practice Calendar](practice-calendar/): Book fictional club sessions in a weekly grid, detecting duplicate slot reservations and allowing removal.
- [Kit Check](kit-check/): Check a fictional club kit inventory before a match and export the checked list.
- [Locker Label](locker-label/): Personalize and export a printable vector locker label with club, initials and number.
- [Tournament Tree](tournament-tree/): Choose semifinal winners and then the fictional final champion; resetting a semifinal invalidates its downstream result.
- [Doubles Pairing](doubles-pairing/): Create two-person pairs from a fictional roster without duplicate player assignment.
- [School Bell](school-bell/): Move a simulated school clock and identify the class period or break from a fictional timetable.
- [Court Positions](court-positions/): Choose a model player and move their marker among nine labeled court cells; prevent marker overlap.
- [Shot Chart](shot-chart/): Plot fictional made and missed basketball attempts into court zones; calculate zone totals and export the attempt data.
- [Lap Clock](lap-clock/): Run a reversible local elapsed-time stopwatch and record lap splits for fictional club event timing.
- [Rally Sequence](rally-sequence/): Record an imagined sequence of rally shots, alternate player labels automatically, and undo or export the sequence.
- [Shot Tally](shot-tally/): Enter sample attempts and successful shots to show exact percentage with a live bar and sensible validation.
- [Event Ticket](event-ticket/): Customize a fictional school sports event admission ticket and download its print-ready SVG.
- [Goal Notebook](goal-notebook/): Set a fictional club notebook completion goal, add completed pages and visualize progress without exceeding the target.
- [Attendance Sheet](attendance-sheet/): Cycle each fictional club member between unmarked, present and absent, with totals and a CSV export.
- [Gym Allocation](gym-allocation/): Allocate two model clubs across six court blocks with a limited block allowance and release blocks by clicking.
- [Shuttle Stock](shuttle-stock/): Manage sample shuttle stock as full tubes and loose units, with exact totals and stock limits.
- [Jersey Studio](jersey-studio/): Personalize a fictional team jersey preview by color and number, then export the actual design.
- [Match Comparison](match-comparison/): Compare two fictional team score sequences side by side, with cumulative points and actual point differential.
- [Photo Layout](photo-layout/): Create a fictional club photo-card layout with a live border, caption and actual SVG export referencing no external artwork.
- [Club Poster](club-poster/): Compose a fictional club announcement using headline, alignment and accent color controls, and export its exact text settings.
- [Notice Board](notice-board/): Post and search fictional student club notices, pin important items, and remove them with undo.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
