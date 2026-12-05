import { layout } from '../layout.mjs';
import { loadRegistry, loadPatterns, storybookBase } from '../data.mjs';

const registry = await loadRegistry();
const patterns = await loadPatterns();

const rows = registry
  .map(
    (c) => `<tr>
  <td><code>${c.tag}</code></td>
  <td>${c.name}</td>
  <td><span class="status status-${c.status}">${c.status}</span></td>
  <td>${c.tier}</td>
  <td><a href="${c.href}">Storybook</a></td>
</tr>`,
  )
  .join('\n');

const patternCards = patterns
  .map(
    (p) => `<li>
  <h3><a href="${p.href}">${p.name}</a></h3>
  <p>${p.summary}</p>
  <p><small>Uses ${p.components.length} component tags. Status and demos live in <a href="${storybookBase}">Storybook</a>.</small></p>
</li>`,
  )
  .join('\n');

export const componentsPage = layout({
  title: 'Components',
  description: `Index of the ${registry.length} Civic DS components: names, tags, lifecycle status, and Storybook links.`,
  active: '/components/',
  content: `
<h1>Components</h1>
<p>This index is generated from <code>spec/registry.json</code>, the single source of truth for component names and lifecycle status. Each name links to its documentation page in the <a href="${storybookBase}">Storybook</a> (development default: <code>http://localhost:6006/</code>).</p>
<p class="notice">Statuses reflect the current registry. Stable components still evolve; read the Storybook page for each component before relying on it.</p>
<table>
  <caption>All ${registry.length} registered components</caption>
  <thead>
    <tr><th scope="col">Tag</th><th scope="col">Name</th><th scope="col">Status</th><th scope="col">Tier</th><th scope="col">Docs</th></tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>
`,
});

export const patternsPage = layout({
  title: 'Patterns',
  description: 'Composed civic journeys built from Civic DS components, such as the Permit Journey.',
  active: '/patterns/',
  content: `
<h1>Patterns</h1>
<p>Patterns combine existing components into complete civic journeys, including errors, handoffs, and recovery. They are demonstrated in the <a href="${storybookBase}">Storybook</a>.</p>
<p class="notice">Only one pattern exists so far. More will be added as journeys are designed against real civic tasks.</p>
<ul class="cards">
${patternCards}
</ul>
`,
});
