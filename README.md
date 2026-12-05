# desyncdotdev/shared

Settings every desyncdotdev repository shares.

## Renovate

A repository's `renovate.json` extends the preset here:

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["local>desyncdotdev/shared"]
}
```

Renovate then waits a week before it offers a new version, pins GitHub Actions to a commit, puts the updates of
GitHub Actions, Composer and npm in one pull request each (major versions apart), and titles them `deps: …`, so the
release notes list them under 📦 Dependencies.

## Releases

A repository releases with the release-please workflow here. It keeps a pull request open for the next release, opened
as the desyncdotdev app so that its checks run, and tags the release once that is merged.

A repository calls it on every push to `main`, pinned to a commit of this repository (Renovate keeps it up to date):

```yaml
on:
  push:
    branches: [main]

permissions: {}

jobs:
  release-please:
    uses: desyncdotdev/shared/.github/workflows/release-please.yml@<commit> # main
    secrets:
      BOT_PRIVATE_KEY: ${{ secrets.BOT_PRIVATE_KEY }}
    permissions: {}
```

The organization's `BOT_CLIENT_ID` variable and `BOT_PRIVATE_KEY` secret have to be shared with it.

release-please only reads its settings from the repository itself, so each one keeps them in its own
`release-please-config.json`. Give it these headings for the release notes, the same everywhere:

```json
"changelog-sections": [
  { "type": "feat", "section": "✨ Features" },
  { "type": "fix", "section": "🐛 Bug fixes" },
  { "type": "perf", "section": "⚡ Performance" },
  { "type": "revert", "section": "⏪ Reverted" },
  { "type": "deps", "section": "📦 Dependencies" },
  { "type": "docs", "section": "📖 Documentation" },
  { "type": "refactor", "section": "♻️ Refactor" },
  { "type": "test", "section": "🧪 Tests" },
  { "type": "build", "section": "🏗️ Build" },
  { "type": "ci", "section": "🤖 CI" },
  { "type": "style", "section": "🎨 Style" },
  { "type": "chore", "section": "🧹 Chores" }
]
```

Every type has a heading, so every merged pull request leads to a release. A repository's title check should accept
the same types.
