import { layout, statusBadge, icons, pagehead, NEW_TAB, NEW_TAB_ATTRS } from '../layout.mjs';
import { loadRegistry, loadPatterns, storybookBase } from '../data.mjs';

const registry = await loadRegistry();
const patterns = await loadPatterns();

const SHOWCASE = { 'municipal-site': '/showcase/' };
const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export const componentsRows = (entries = registry) =>
  entries
    .map(
      (c) => `<tr>
  <td><a href="${c.href}">${c.name}</a></td>
  <td><code>${c.tag}</code></td>
  <td>${statusBadge(c.status)}</td>
  <td>${c.tier}</td>
  <td><a href="${c.storybookHref}">Storybook</a></td>
</tr>`,
    )
    .join('\n');

export const componentsPage = (entries = registry) => {
  const counts = entries.reduce((acc, c) => ((acc[c.status] = (acc[c.status] ?? 0) + 1), acc), {});
  return layout({
    title: 'Components',
    description: `Index of the ${entries.length} Civic DS components: names, tags, lifecycle status, and links to generated documentation pages and Storybook.`,
    active: '/components/',
    content: `
${pagehead({
  eyebrow: 'Component index',
  title: 'Components',
  lead: `${entries.length} web components, each specified by a contract before it was built. Every page has a live example rendered by the library itself.`,
})}
<p class="meta-row">${Object.entries(counts)
      .map(([status, n]) => `${statusBadge(status)}<span>${n}</span>`)
      .join('')}</p>
<p class="notice">This index is generated from <code>spec/registry.json</code>, the source of truth for names and lifecycle status. A <code>stable</code> component passed the lifecycle gate; the package is pre-1.0, so this is not yet a 1.0 compatibility guarantee.</p>
<div class="table-scroll"><table>
  <caption>All ${entries.length} registered components</caption>
  <thead>
    <tr><th scope="col">Name</th><th scope="col">Tag</th><th scope="col">Status</th><th scope="col">Tier</th><th scope="col">Interactive</th></tr>
  </thead>
  <tbody>
${componentsRows(entries)}
  </tbody>
</table></div>
`,
  });
};

const patternCards = patterns
  .map(
    (p) => `<li><civic-card>
  <civic-card-header>
    <civic-card-title><a class="card-link" href="${p.href}">${esc(p.name)}</a></civic-card-title>
    <civic-card-description>${esc(p.summary)}</civic-card-description>
  </civic-card-header>
  <civic-card-footer><span class="meta-row"><civic-badge variant="secondary">${p.components.length} tags</civic-badge><civic-badge variant="ghost">${p.states.length} states</civic-badge></span></civic-card-footer>
</civic-card></li>`,
  )
  .join('\n');

export const patternsPage = layout({
  title: 'Patterns',
  description: 'Composed civic journeys and page templates built from Civic DS components: the Municipal site, the Permit Journey, and the journeys that follow.',
  active: '/patterns/',
  content: `
${pagehead({
  eyebrow: 'Composed patterns',
  title: 'Patterns',
  lead: 'Patterns compose existing components and semantic tokens into whole pages and journeys. They introduce no new components: gaps found while composing become proposals for contracts. The archetypes behind them are described on the <a href="/patterns/service-patterns/">Service patterns</a> page.',
})}
<ul class="card-grid">
${patternCards}
</ul>
<p>Each pattern is a Storybook story set and an installable kit (<code>npx sketchbook kits add &lt;kit&gt;</code>). The Municipal site is also published as browsable pages: see the <a href="/showcase/"${NEW_TAB_ATTRS}>showcase site${NEW_TAB}</a>. Interactive demos: <a href="${storybookBase}">Storybook</a>.</p>
`,
});

const patternTagList = (pattern) =>
  `<ul class="tag-list">
${pattern.components
  .map((c) =>
    c.href
      ? `<li><a href="${c.href}">${c.name}</a> <code>${c.tag}</code></li>`
      : `<li><code>${c.tag}</code></li>`,
  )
  .join('\n')}
</ul>`;

const plainList = (items) => `<ul>
${items.map((item) => `<li>${item}</li>`).join('\n')}
</ul>`;

export const patternPages = patterns.map((pattern) => {
  const linkedCount = pattern.components.filter((c) => c.href).length;
  const showcase = SHOWCASE[pattern.slug];
  const content = `
${pagehead({
  eyebrow: 'Pattern',
  title: pattern.name,
  lead: pattern.summary,
})}
<p class="link-row">
  ${showcase ? `<civic-button href="${showcase}">Browse the pages ${icons.arrow}</civic-button>` : ''}
  <civic-button variant="tertiary" href="${pattern.storybookHref}">Open in Storybook ${icons.external}</civic-button>
</p>
<p class="notice">All content in this pattern is synthetic. Nothing calls a real service.</p>

<h2>When to use and how to adapt</h2>
${pattern.readmeHtml}

<h2>Component tags used</h2>
<p>This pattern composes ${pattern.components.length} component tags; ${linkedCount} of them have their own page on this site.</p>
${patternTagList(pattern)}

<h2>States</h2>
<p>Each state is a Storybook story. Names are the story ids.</p>
${plainList(pattern.states.map((s) => `<code>${s}</code>`))}

<h2>Landmarks</h2>
${plainList(pattern.landmarks)}

<h2>Accessibility notes</h2>
${plainList(pattern.a11y)}
`;
  return {
    slug: pattern.slug,
    html: layout({
      title: `${pattern.name} pattern`,
      description: `How the ${pattern.name} pattern composes ${pattern.components.length} Civic DS component tags, what to replace before production use, and its accessibility notes.`,
      active: '/patterns/',
      content,
    }),
  };
});
