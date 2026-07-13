# Contributor guide

## Project intent

`envhero` is a tiny, zero-runtime-dependency ESM library for validating environment variables as early as possible. Keep the public API focused, predictable, and easy to audit. Do not add runtime dependencies, `.env` loading, a schema system, or unrelated configuration features.

## Tooling

- Use Node.js, pnpm, and Lefthook through the versions pinned in `mise.toml`.
- Run `mise install` and `mise run install` after cloning. The install task installs dependencies and the Git pre-commit hook.
- Use pnpm for dependency and script operations. Never create or commit `package-lock.json` or `yarn.lock`.
- Format and lint with Biome. Use two spaces and omit semicolons except where automatic semicolon insertion requires them.

## Development workflow

- Keep implementation in `src/index.ts` and preserve ESM exports and generated TypeScript declarations.
- Add runtime coverage with `node:test` and `node:assert/strict`; do not add an external test framework.
- Add or update compile-time fixtures when public types change.
- Run `pnpm check` before committing. Lefthook and CI enforce the same aggregate quality gate.
- Confirm `npm pack --dry-run` includes only intentional distributable files.

## Releases

- Never publish directly from a contributor branch and never add npm credentials to the repository.
- Use Conventional Commit titles (`fix:`, `feat:`, or `feat!:`) so Release Please can calculate versions and changelogs.
- Follow `RELEASING.md`; merge the generated Release Please PR to create the GitHub release and publish from `.github/workflows/publish.yml` using npm trusted publishing and GitHub OIDC.
- Stable releases publish to `latest`; prereleases must use their explicit channel. Release Please owns `package.json` version changes, `CHANGELOG.md`, and release tags.
