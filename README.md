# desyncdotdev/shared

Shared configuration for desyncdotdev repositories.

## Renovate

`default.json` is the org-wide Renovate preset:

- `config:recommended`
- GitHub Actions pinned to digests, with the full release version (`v7.0.1`, not `v7`) in the comment (`helpers:pinGitHubActionDigestsToSemver`)
- Semantic commits (`:semanticCommits`), with `ci` as the type for GitHub Actions updates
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
`desyncdotdev` GitHub App, whose pull requests, unlike those of a workflow's own token, get their checks; the
organization's `BOT_CLIENT_ID` variable and `BOT_PRIVATE_KEY` secret must be shared with the repository, which
passes the secret on (not `secrets: inherit`, which would hand over all of its secrets).

GitHub writes the release notes, so each lists its pull requests with who made them, thanks anyone contributing for
the first time and links to the full comparison. The workflow labels each merged pull request by its
[Conventional Commits](https://www.conventionalcommits.org/) title, and the repository's `.github/release.yml` turns
the labels into headings:

| Title | Label | Heading |
| --- | --- | --- |
| `feat!: …`, any type with `!` | `breaking change` | ⚠️ Breaking changes |
| `feat: …` | `feature` | ✨ New features |
| `fix: …` | `bug fix` | 🐛 Bug fixes |
| `perf: …` | `performance` | ⚡ Faster |
| `revert: …`, `Revert "…"` | `revert` | ↩️ Undone |
| `docs: …` | `documentation` | 📖 Documentation |
| `chore(deps): …`, `ci(deps): …`, `deps: …` | `dependencies` | 📦 Dependency updates |
| anything else | `maintenance` | 🧹 Behind the scenes |

Every merged pull request is in the notes, so any of them makes release-please propose a release.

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

The repository keeps two files of its own, as release-please and GitHub read them from the repository itself, not
from here:

- `release-please-config.json`, with `"changelog-type": "github"` and what else the repository needs (its version
  files, its first version), and `.release-please-manifest.json`.
- `.github/release.yml`, the headings above: copy it from one of the repositories that use this, such as
  `desyncdotdev/home-assistant-eteck-tariffs`.
