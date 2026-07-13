# Releasing envhero

Release Please prepares versions and changelogs from Conventional Commits. Merging its release PR creates the GitHub release, then the same workflow publishes to npm with trusted publishing. No npm token is stored in GitHub.

## One-time configuration

The repository setting **Allow GitHub Actions to create and approve pull requests** must remain enabled.

The `envhero` package on npm must have this trusted publisher:

- Publisher: **GitHub Actions**
- Organization or user: **lmammino**
- Repository: **envhero**
- Workflow filename: **publish.yml**
- Environment: leave blank
- Allowed action: **npm publish** only

The workflow filename is case-sensitive and must be entered without `.github/workflows/`. The repository must remain public for npm provenance, and `package.json.repository.url` must continue to identify `lmammino/envhero` exactly.

Stable releases publish to `latest`. Prereleases publish with an explicit channel such as `alpha`; consumers must install them explicitly with a selector such as `envhero@alpha`.

## Preparing changes

Use Conventional Commit titles when merging work to `main`:

- `fix: handle another boolean representation` requests a patch release.
- `feat: add a URL environment helper` requests a minor release.
- `feat!: redesign parsing errors` requests a major release.
- `docs:`, `test:`, `ci:`, and `chore:` changes do not normally request a release by themselves.

For squash merges, make the pull-request title the Conventional Commit that should appear in the changelog.

Every push to `main` runs `.github/workflows/publish.yml`. Release Please creates or updates one release PR containing only the proposed version and `CHANGELOG.md`. Review that PR before merging it. Because it is created with GitHub's short-lived workflow token, it may not trigger a separate pull-request CI run; the source changes have already passed CI, and the publish job reruns the complete quality gate before npm publication.

## Publishing

Merge the Release Please PR. The resulting push to `main` will:

1. Create the matching Git tag and GitHub release.
2. Run the complete `pnpm check` quality gate against that tag.
3. Derive the npm dist-tag from the SemVer prerelease suffix.
4. Publish through npm OIDC with provenance.
5. Verify registry metadata and smoke-test a clean installation.

Prerelease channels are derived from the version: `-alpha.*` publishes to `alpha`, `-beta.*` to `beta`, and `-rc.*` to `rc`. Only a stable version publishes to `latest`.

## Stable releases

Release Please is configured for stable SemVer releases. A `fix:` change increments the patch version, a `feat:` change increments the minor version, and a breaking change increments the major version. Use a `Release-As: x.y.z` Conventional Commit footer only when a specific version must be requested explicitly.

Release tags use the `v<version>` format without a package-name prefix—for example, `v0.1.0`. This must remain aligned with the tag validation in `.github/workflows/publish.yml`.

Trusted publishing requires a GitHub-hosted runner, `id-token: write`, Node.js 22.14 or newer, and npm 11.5.1 or newer. The publish job uses the pinned Node.js 24 toolchain and receives provenance automatically.
