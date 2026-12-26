# Installation and compatible consumer integration

## Illustrated source

Obtain an authorized checkout and serve the repository root over loopback HTTP:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/. Select a chapter in the gallery or open its standalone document. Retain relative script, stylesheet and illustration files. Local example fixture JSON needs an HTTP origin; the underlying native control is independent of external services, account sign-in and npm production dependencies.

For example, open [Basketball Scorebook](../basketball-scorebook/index.html) and add an event to the fictional score ledger, inspect totals, then Undo. The local event array owns the current score; it is not a real competition feed. The existing [Badminton Score](../badminton-score/index.html) and other five held named-character controls remain usable in the illustrated source.

## Prior edition versus verified preview

Historical v0.1.0 release and 26 public package names used neutral geometry and HTML. Preserve the existing version/attachments exactly; historical package integrity/public visibility evidence concerns that version, not verified v0.1.1.

Verified v0.1.1 includes approved original JS/CSS and audited existing type declarations plus code-focused docs/license/metadata; no HTML, art, neutral SVG, gallery, examples or held named runtime. Six named-character controls are source-only; 19 eligible controls plus umbrella passed exact review. School Bell is silent visual schedule UI, not playback.

Download a named reviewed GitHub release archive and install its actual local file into a clean consumer with scripts disabled:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use an exact file from the [verified distribution inventory](STAGING-INVENTORY.md). With authorized GitHub Packages authentication, the verified umbrella command is:

    npm install @brajesh31-dev/blue-box-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

Individual eligible component guides contain their install commands. Public npm submissions remain deferred.

## Compatible consumer integration

The authored scripts are native document-level IIFEs and rely on specific input/output IDs. They are not framework imports, exported mount factories or CustomEvent APIs. Read the actual HTML and declarations to build compatible host-owned markup. Load each JS after its native markup exists and review stylesheet scope/ID collisions. An isolated document is the existing independent-instance model.

Candidate archives contain no runnable illustrated HTML or replacement images. Supply original or properly licensed host art separately. Do not copy held named runtime or fan art into a candidate package. Test with authorized local fixture markup outside the artifact; serve installed JS/CSS through actual installed package paths, verify response bytes against approved source and exercise native state. A source pass or source-runtime fallback cannot prove an installed artifact worked.

## Troubleshooting

- Blank gallery: inspect local server root, relative chapter, CSS/JS and WebP paths.
- Example fixture failure: use HTTP and verify local scenario path and actual selector.
- Native control doesn't update in a host: check required IDs, input/change/click semantics, disabled states and script timing.
- New candidate lacks artwork or standalone entry: expected; host is responsible for compatible markup/presentation.
- If GitHub Packages is inaccessible, use an exact reviewed release archive or authorized source. Public npm submissions remain deferred.
- School Bell sounds absent: expected. It is a local silent visual schedule, not audio.

Use fictional sample data only. Do not include actual attendance records, student names, scores, injuries or private team schedules in issues. Browser development tooling is separate and locked; when unavailable, report pending browser verification. See [packages](PACKAGES.md), [testing](TESTING.md), [architecture](ARCHITECTURE.md) and [examples](EXAMPLES.md).
