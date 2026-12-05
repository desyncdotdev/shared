# desyncdotdev/shared

Shared configuration for desyncdotdev repositories.

## Renovate

`default.json` is the org-wide Renovate preset:

- `config:recommended`
- GitHub Actions pinned to digests, with the full release version (`v7.0.1`, not `v7`) in the comment (`helpers:pinGitHubActionDigestsToSemver`)
- Every update titled `deps: …` (`:semanticCommitTypeAll(deps)`, no scope), so release notes list them under their own heading
- One pull request each for GitHub Actions, Composer and npm/pnpm package updates (not pnpm itself), with major updates in a separate one for each
- A 7-day grace period (`minimumReleaseAge`) before a new release is proposed

To use it, extend it in a repo's `renovate.json` and add repo-specific settings next to it:

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["local>desyncdotdev/shared"]
}
```

## Releases

`.github/workflows/release-please.yml` runs [release-please](https://github.com/googleapis/release-please) for a
repository: it keeps a release pull request open, and tags the release when that is merged. It works as the
`desyncdotdev` GitHub App, whose pull requests, unlike those of a workflow's own token, get their checks. The
organization's `BOT_CLIENT_ID` variable and `BOT_PRIVATE_KEY` secret must be shared with the repository, which passes
the secret on (not `secrets: inherit`, which would hand over all of its secrets).

To use it, call it on a push to `main`, pinned to a commit of this repository (Renovate keeps it up to date), and
read its outputs to deploy or to add files to the release:

```yaml
on:
  push:
    branches: [main]

permissions: {}

jobs:
  release-please:
    uses: desyncdotdev/shared/.github/workflows/release-please.yml@<sha> # main
    secrets:
      BOT_PRIVATE_KEY: ${{ secrets.BOT_PRIVATE_KEY }}
    permissions: {}

  deploy:
    needs: release-please
    if: ${{ needs.release-please.outputs.release_created == 'true' }}
    # … check out needs.release-please.outputs.tag_name
```

release-please reads `release-please-config.json` and `.release-please-manifest.json` from the repository itself,
so each repository keeps its own. Give it these headings for the release notes, in plain English: every type has
one, so every merged pull request is in the notes and leads to a release.

```json
"changelog-sections": [
  {"type": "feat", "section": "✨ New features"},
  {"type": "fix", "section": "🐛 Bug fixes"},
  {"type": "perf", "section": "⚡ Faster"},
  {"type": "revert", "section": "↩️ Undone"},
  {"type": "docs", "section": "📖 Documentation"},
  {"type": "deps", "section": "📦 Dependency updates"},
  {"type": "refactor", "section": "🧹 Behind the scenes"},
  {"type": "test", "section": "🧹 Behind the scenes"},
  {"type": "build", "section": "🧹 Behind the scenes"},
  {"type": "ci", "section": "🧹 Behind the scenes"},
  {"type": "style", "section": "🧹 Behind the scenes"},
  {"type": "chore", "section": "🧹 Behind the scenes"}
]
```
