import { layout } from '../layout.mjs';
import { loadRegistry, loadPatterns, storybookBase } from '../data.mjs';

const registry = await loadRegistry();
const patterns = await loadPatterns();

export const componentsRows = (entries = registry) =>
  entries
    .map(
      (c) => `<tr>
  <td><code>${c.tag}</code></td>
  <td><a href="${c.href}">${c.name}</a></td>
  <td><span class="status status-${c.status}">${c.status}</span></td>
  <td>${c.tier}</td>
  <td><a href="${c.storybookHref}">Storybook</a></td>
</tr>`,
    )
    .join('\n');

const patternCards = patterns
  .map(
    (p) => `<li>
  <h3><a href="${p.href}">${p.name}</a></h3>
  <p>${p.summary}</p>
  <p><small>Uses ${p.components.length} component tags. Interactive demo in <a href="${p.storybookHref}">Storybook</a>.</small></p>
</li>`,
  )
  .join('\n');

export const componentsPage = (entries = registry) => {
  const rows = componentsRows(entries);
  return layout({
  title: 'Components',
  description: `Index of the ${entries.length} Civic DS components: names, tags, lifecycle status, and links to generated documentation pages and Storybook.`,
  active: '/components/',
  content: `
<h1>Components</h1>
<p>This index is generated from <code>spec/registry.json</code>, the single source of truth for component names and lifecycle status. Each name links to its generated documentation page under <code>/components/&lt;slug&gt;/</code>, built from that component's contract. The Storybook link is the interactive reference.</p>
<p class="notice">Statuses reflect the current registry. Stable components still evolve; read the generated page and the Storybook docs story for each component before relying on it.</p>
<table>
  <caption>All ${entries.length} registered components</caption>
  <thead>
    <tr><th scope="col">Tag</th><th scope="col">Name</th><th scope="col">Status</th><th scope="col">Tier</th><th scope="col">Docs</th></tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>
`,
});
};

export const patternsPage = layout({
  title: 'Patterns',
  description: 'Composed civic journeys built from Civic DS components, such as the Permit Journey.',
  active: '/patterns/',
  content: `
<h1>Patterns</h1>
<p>Patterns combine existing components into complete civic journeys, including errors, handoffs, and recovery. Each pattern has a generated reference page here and an interactive demo in the <a href="${storybookBase}">Storybook</a>.</p>
<p class="notice">Only one pattern exists so far. More will be added as journeys are designed against real civic tasks.</p>
<ul class="cards">
${patternCards}
</ul>
`,
});

const patternTagList = (pattern) =>
  `<ul class="tag-list">
${pattern.components
  .map((c) =>
    c.href
      ? `<li><code>${c.tag}</code> — <a href="${c.href}">${c.name}</a> <span class="status status-${c.status}">${c.status}</span></li>`
      : `<li><code>${c.tag}</code> <small>(no generated docs page)</small></li>`,
  )
  .join('\n')}
</ul>`;

const patternStateList = (pattern) =>
  `<ul>
${pattern.states.map((state) => `<li><code>${state}</code></li>`).join('\n')}
</ul>`;

const patternLandmarkList = (pattern) =>
  `<ul>
${pattern.landmarks.map((item) => `<li>${item}</li>`).join('\n')}
</ul>`;

const patternA11yList = (pattern) =>
  `<ul>
${pattern.a11y.map((item) => `<li>${item}</li>`).join('\n')}
</ul>`;

export const patternPages = patterns.map((pattern) => {
  const linkedCount = pattern.components.filter((c) => c.href).length;
  const content = `
<h1>${pattern.name} pattern</h1>
<p class="lead">${pattern.summary}</p>
<p>Interactive demo: <a href="${pattern.storybookHref}">${pattern.name} in Storybook</a>. The demo is fully synthetic; nothing calls a real service.</p>

<h2>Component tags used</h2>
<p>This pattern composes ${pattern.components.length} component tags; ${linkedCount} of them have generated documentation pages on this site.</p>
${patternTagList(pattern)}

<h2>When to use and how to adapt</h2>
${pattern.readmeHtml}

<h2>States demonstrated</h2>
<p>Each state is a Storybook story of the pattern. Names are the story ids.</p>
${patternStateList(pattern)}

<h2>Landmarks</h2>
${patternLandmarkList(pattern)}

<h2>Accessibility notes</h2>
${patternA11yList(pattern)}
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
