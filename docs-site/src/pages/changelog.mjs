/**
 * Public changelog page. Renders `CHANGELOG.md` so release notes stay in one
 * source of truth, in the Sketchbook release style: newest first, with links
 * to the matching GitHub source and npm package when a release was published.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { layout, NEW_TAB, NEW_TAB_ATTRS } from '../layout.mjs';
import { docsVersion, repoUrl } from '../data.mjs';
import { markdownToHtml } from '../markdown.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..', '..');

const changelogRaw = await readFile(path.join(root, 'CHANGELOG.md'), 'utf8');

const RELEASE_HEADING = /^## \[(.+?)\] — (.+)$/gm;
const matches = [...changelogRaw.matchAll(RELEASE_HEADING)];

const releases = matches.map((match, index) => {
  const start = match.index + match[0].length;
  const end = index + 1 < matches.length ? matches[index + 1].index : changelogRaw.length;
  return {
    version: match[1],
    date: match[2],
    body: markdownToHtml(changelogRaw.slice(start, end).trim()),
  };
});

const npmVersions = 'https://www.npmjs.com/package/@usesketchbook/civic-ds?activeTab=versions';
const npmVersion = (version) =>
  `https://www.npmjs.com/package/@usesketchbook/civic-ds/v/${version}`;
const isPublishedRelease = (version) => !version.includes('-') && version >= '0.4.0';

const releaseLinks = ({ version }) => {
  const links = [
    `<a href="${repoUrl}/releases/tag/v${version}"${NEW_TAB_ATTRS}>GitHub release v${version}${NEW_TAB}</a>`,
    `<a href="${repoUrl}/tree/v${version}"${NEW_TAB_ATTRS}>Tagged source v${version}${NEW_TAB}</a>`,
  ];
  if (isPublishedRelease(version)) {
    links.push(
      `<a href="${npmVersion(version)}"${NEW_TAB_ATTRS}>npm package ${version}${NEW_TAB}</a>`,
    );
  }
  return `<p class="docs-release-links">${links.join(' · ')}</p>`;
};

const releaseResources = `
<h2 id="release-resources">Release resources</h2>
<ul>
  <li><a href="${repoUrl}/releases"${NEW_TAB_ATTRS}>All GitHub releases${NEW_TAB}</a></li>
  <li><a href="${npmVersions}"${NEW_TAB_ATTRS}>All npm package versions${NEW_TAB}</a></li>
  <li><a href="${repoUrl}/tags"${NEW_TAB_ATTRS}>All Git tags${NEW_TAB}</a></li>
</ul>
<p>The package is currently published as <code>@usesketchbook/civic-ds@${docsVersion}</code>.</p>
`;

const changelog = releases
  .map(
    (release) => `
<section aria-labelledby="release-${release.version.replaceAll('.', '-')}">
  <h2 id="release-${release.version.replaceAll('.', '-')}">${release.version} — ${release.date}</h2>
  ${releaseLinks(release)}
  ${release.body}
</section>
`,
  )
  .join('\n');

const page = layout({
  title: 'Changelog',
  description: 'Civic DS release notes and the matching GitHub source and npm package.',
  active: '/changelog/',
  content: `
<div class="docs-pagehead">
  <p class="docs-eyebrow">Project</p>
  <h1>Changelog</h1>
  <p class="lead">What changed in Civic DS releases, with the matching code and package.</p>
</div>

<p>Civic DS releases are documented in <code>CHANGELOG.md</code> and rendered here, newest first. Links on this page point to the current documentation; the tagged source shows the files as they were released. The package is a beta, pre-1.0 release: APIs and tokens may change before 1.0.</p>

${releaseResources}

${changelog}
`,
});

export default page;
