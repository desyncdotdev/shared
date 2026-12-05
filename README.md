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
GitHub Actions, Composer and npm in one pull request each (major versions apart).

## Releases

A repository releases with the release-please workflow here. It keeps a pull request open for the next release, opened
as the desyncdotdev app so that its checks run, and tags the release once that is merged. The release notes have the
same headings everywhere, such as ✨ Features, 🐛 Bug fixes and 📦 Dependencies, set in `release-please/`.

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

Its own `release-please-config.json` holds the rest, such as the files that carry the version. The organization's
`BOT_CLIENT_ID` variable and `BOT_PRIVATE_KEY` secret have to be shared with it.
