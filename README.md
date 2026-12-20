# desyncdotdev/shared

Settings every desyncdotdev repository shares.

## Renovate

A repository's `.github/renovate.json` extends the preset here:

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["local>desyncdotdev/shared"]
}
```

Renovate then waits a week before it offers a new version, pins GitHub Actions to a commit, puts the updates of
GitHub Actions, Composer and npm in one pull request each (major versions apart), and titles them `deps: …`, so the
release notes list them under 📦 Dependencies. Each pull request shows the
[Merge Confidence](https://docs.renovatebot.com/merge-confidence/) badges (Age, Adoption, Passing and Confidence) for
Go, npm, Maven, PyPI, NuGet, Packagist and RubyGems packages.

Two kinds of releases come in at once, without the week's wait:

- our own, such as the desyncdotdev Terraform providers
- runtimes and server software, such as Node, PHP, FrankenPHP, Go, Python, k3s and cloudflared, so their security
  releases never wait (the full list is in `default.json`)

Renovate only offers an update for a version it can see. Write runtimes out in full (`node = "26.15.1"`, not `"26"`), and
pin Docker images to a digest, or a new release gets no pull request.

## Release notes

release-please reads its settings from the repository itself, so each repository copies these headings into its own
`.github/release-please-config.json`, the same everywhere:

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
