# Code-only release and registry process

Original illustrated source is private in npm package manifests. Use the staging tool in a fresh output directory; it produces independently installable neutral code-only archives, SHA256SUMS and packages.json including SHA512 integrity. Each archive must omit fan raster artwork. The original source and neutral staged UI both require actual browser checks before release.

The explicit manual GitHub Release workflow requires confirmation release-code-only on main, gates source contracts, security, locked audit and runtime/package QA, then creates a version tag without overwrite and uploads the 26 code-only tarballs plus checksums and manifest. GitHub automatically generated source archives may contain the existing fan artwork; only the explicit tarball attachments are the code-only distributions.

GitHub Packages publication requires manual confirmation publish-github-packages on main and user-approved scope, account quota and visibility. Publisher verifies exact archive integrity, refuses mismatching existing versions and targets only https://npm.pkg.github.com. Standard public runner use and actual billing must be verified. Never publish to npmjs.org, expose credentials or authorize purchases. Local packages and a passing static suite are not proof of publication.

## Verified initial publication

On 25 December 2026, release [v0.1.0](https://github.com/brajesh31-dev/blue-box-fan-ui/releases/tag/v0.1.0) was published from commit `f0eec72bb6ee8e74ccd6dcc9bd7fb2973522d4d9` with 26 code-only tarballs, SHA256SUMS, and the package manifest. The [release workflow](https://github.com/brajesh31-dev/blue-box-fan-ui/actions/runs/51743611286) and [registry workflow](https://github.com/brajesh31-dev/blue-box-fan-ui/actions/runs/51743662480) both passed. The registry run verified all 26 version integrity values, and the GitHub package listings confirmed public visibility for the umbrella and all 25 standalone controls. This does not certify any future version.

Review [installation](INSTALLATION.md), [dependency policy](DEPENDENCIES.md) and [test procedure](TESTING.md). Keep security protections intact.
