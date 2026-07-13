# Releasing envhero

Releases are published from GitHub Actions with npm trusted publishing. No npm token is stored in GitHub.

## One-time npm configuration

After `.github/workflows/publish.yml` exists on the default branch, open the `envhero` package settings on npm and configure a trusted publisher with:

- Publisher: **GitHub Actions**
- Organization or user: **lmammino**
- Repository: **envhero**
- Workflow filename: **publish.yml**
- Environment: leave blank
- Allowed action: **npm publish** only

The workflow filename is case-sensitive and must be entered without `.github/workflows/`. The repository must remain public for npm provenance, and `package.json.repository.url` must continue to identify `lmammino/envhero` exactly.

The npm registry requires every package to have a `latest` tag, so it cannot be removed. The initial name-claim release therefore remains on `latest` until the first stable release. Prereleases must always publish with an explicit channel such as `alpha`; the workflow verifies that a prerelease does not move `latest` to the new version. Consumers should install prereleases explicitly with `envhero@alpha`.

After the first OIDC release succeeds, set npm package **Publishing access** to **Require two-factor authentication and disallow tokens**, then revoke any obsolete automation tokens.

## Publishing a version

1. Update `package.json` to the intended version and run `pnpm install` so `pnpm-lock.yaml` stays in sync.
2. Run the complete verification suite:

   ```bash
   mise install
   pnpm install --frozen-lockfile
   pnpm check
   ```

3. Commit and push the version change to `main`.
4. Create a GitHub Release whose tag is exactly `v${package.json.version}`. Mark versions containing a SemVer prerelease suffix as prereleases.
5. Publish the GitHub Release. The OIDC workflow validates, publishes, verifies the dist-tag, and installs the package in a clean directory.

Prerelease channels are derived from the version: `-alpha.*` publishes to `alpha`, `-beta.*` to `beta`, and `-rc.*` to `rc`. Only a stable version can publish to `latest`.

Trusted publishing requires a GitHub-hosted runner, `id-token: write`, Node.js 22.14 or newer, and npm 11.5.1 or newer. The release workflow uses the pinned Node.js 24 toolchain and receives provenance automatically.
