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
