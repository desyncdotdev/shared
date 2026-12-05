// Runs release-please the way its GitHub Action does, with the changelog headings of this
// repository (changelog-sections.json) in place of the repository's own. The rest of the
// settings come from the repository's release-please-config.json.
const fs = require('node:fs');
const { GitHub, Manifest } = require('release-please');
const changelogSections = require('./changelog-sections.json');

async function loadManifest(github) {
  const manifest = await Manifest.fromManifest(
    github,
    github.repository.defaultBranch,
    'release-please-config.json',
    '.release-please-manifest.json',
  );
  for (const config of Object.values(manifest.repositoryConfig)) {
    config.changelogSections = changelogSections;
  }
  return manifest;
}

async function main() {
  const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
  const github = await GitHub.create({ owner, repo, token: process.env.RELEASE_PLEASE_TOKEN });

  // Tags the release of a release pull request that was just merged, then opens or updates the
  // next one, each from a fresh read of the repository, as the action does.
  const releases = (await (await loadManifest(github)).createReleases()).filter(Boolean);
  await (await loadManifest(github)).createPullRequests();

  const release = releases.find((created) => (created.path || '.') === '.');
  const outputs = [`release_created=${Boolean(release)}`, `tag_name=${release ? release.tagName : ''}`];
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `${outputs.join('\n')}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
