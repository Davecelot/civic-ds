/**
 * Generates one documentation page per registered component from
 * spec/registry.json and spec/components/<name>/contract.json.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { layout, statusBadge, icons, pagehead } from './layout.mjs';
import { EXAMPLES } from './examples.mjs';
import { loadRegistry, storybookDocUrl } from './data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/** Slug from the tag: "civic-aspect-ratio" -> "aspect-ratio". */
export function slugFor(tag) {
  return tag.replace(/^civic-/, '');
}

function list(items, className = '') {
  if (!items || items.length === 0) return '';
  const cls = className ? ` class="${esc(className)}"` : '';
  return `<ul${cls}>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
}

function table(caption, headers, rows) {
  if (rows.length === 0) return '';
  return `<div class="table-scroll"><table>
  <caption>${caption}</caption>
  <thead>
    <tr>${headers.map((h) => `<th scope="col">${h}</th>`).join('')}</tr>
  </thead>
  <tbody>
${rows
  .map(
    (cells) =>
      `    <tr>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`,
  )
  .join('\n')}
  </tbody>
</table></div>`;
}

function sections(props) {
  const propRows = [];
  const slotRows = [];
  for (const [name, p] of Object.entries(props)) {
    const note = esc(p.note ?? '');
    if (p.type === 'slot') {
      slotRows.push([`<code>${esc(name)}</code>`, note || 'Default slot.']);
    } else if (p.type === 'instanceSwap') {
      slotRows.push([
        `<code>${esc(p.attribute ?? `slot=${name.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}`)}</code>`,
        note || 'Named slot.',
      ]);
    } else {
      const def =
        p.default === null || p.default === undefined
          ? '—'
          : `<code>${esc(typeof p.default === 'string' ? `"${p.default}"` : p.default)}</code>`;
      const values = p.values
        ? p.values.map((v) => `<code>${esc(v)}</code>`).join(', ')
        : esc(p.type ?? '');
      propRows.push([`<code>${esc(name)}</code>`, values, def, note]);
    }
  }
  return { propRows, slotRows };
}

async function loadContract(entry) {
  const file = path.join(root, 'spec', 'components', path.basename(entry.path), 'contract.json');
  return JSON.parse(await readFile(file, 'utf8'));
}

export function preview(slug) {
  const example = EXAMPLES[slug];
  if (!example) return '';
  if (example.note) return `<p class="notice">${esc(example.note)}</p>`;
  const live = example.stage ? `<div class="preview__stage">${example.html}</div>` : example.html;
  return `<section class="preview" aria-label="Live example">
<div class="preview__canvas">${live}</div>
<details class="preview__code"><summary>Show the markup</summary><pre><code>${esc(example.html)}</code></pre></details>
</section>`;
}

function whenToUse(contract) {
  const use = (contract.aiHints?.useCases ?? []).map(
    (u) => `<strong>${esc(u.when)}:</strong> ${esc(u.use)}`,
  );
  const avoid = (contract.aiHints?.antiPatterns ?? []).map(
    (a) => `<strong>${esc(a.pattern)}</strong>${a.why ? `: ${esc(a.why)}` : ''}`,
  );
  if (use.length === 0 && avoid.length === 0) return '';
  return `
<h2>When to use / when not to use</h2>
${use.length ? `<h3>Use for</h3>${list(use)}` : ''}
${avoid.length ? `<h3>Do not use for</h3>${list(avoid)}` : ''}
`;
}

export async function componentPage(entry) {
  const contract = await loadContract(entry);
  const storybookUrl = storybookDocUrl('components', entry.name);
  const { propRows, slotRows } = sections(contract.props ?? {});

  const propsTable = table(
    `Props of ${esc(contract.tag)}`,
    ['Prop', 'Type / values', 'Default', 'Notes'],
    propRows,
  );

  // Slots from contract.content (anatomy slots) and slot/instanceSwap props.
  const contentSlots = Object.entries(contract.content ?? {}).map(([name, s]) => [
    `<code>${esc(name)}</code>`,
    s.required ? 'Required' : 'Optional',
    esc(s.notes ?? s.component ?? ''),
  ]);
  const allSlotRows = [...contentSlots];
  const seen = new Set(contentSlots.map((r) => r[0]));
  for (const r of slotRows) if (!seen.has(r[0])) allSlotRows.push([r[0], 'Optional', r[1]]);
  // Drop the redundant generic "label" row when the contract already documents
  // the default slot under content.
  const deduped = seen.has('default')
    ? allSlotRows.filter((r) => r[0] !== '<code>label</code>')
    : allSlotRows;
  const slotsTable = table(
    `Slots of ${esc(contract.tag)}`,
    ['Slot', 'Required', 'Notes'],
    deduped,
  );

  const partRowsFor = (anatomy) =>
    (anatomy ?? [])
      .filter((a) => a.part)
      .map((a) => [
        `<code>part="${esc(a.part)}"</code>`,
        esc(a.role ?? ''),
        esc(a.notes ?? ''),
      ]);

  const partsTable = table(
    `CSS shadow parts of ${esc(contract.tag)}`,
    ['Part', 'Role', 'Notes'],
    partRowsFor(contract.anatomy),
  );

  // Sub-elements (contract.elements[]): each contributes its props to the
  // Props section and its anatomy parts to the Parts section, captioned
  // with the element tag.
  const elementPropsTables = (contract.elements ?? [])
    .filter((el) => el.props && Object.keys(el.props).length > 0)
    .map((el) =>
      table(
        `Props of ${esc(el.tag)}`,
        ['Prop', 'Type / values', 'Default', 'Notes'],
        sections(el.props).propRows,
      ),
    )
    .join('\n');
  const elementPartsTables = (contract.elements ?? [])
    .map((el) =>
      table(
        `CSS shadow parts of ${esc(el.tag)}`,
        ['Part', 'Role', 'Notes'],
        partRowsFor(el.anatomy),
      ),
    )
    .filter(Boolean)
    .join('\n');
  const hasElementProps = elementPropsTables !== '';
  const hasElementParts = elementPartsTables !== '';

  const dims = contract.variantMatrix?.dimensions ?? {};
  const variantLists = Object.entries(dims).map(
    ([dim, values]) =>
      `<p><strong>${esc(dim)}</strong>: ${values.map((v) => `<code>${esc(v)}</code>`).join(', ')}</p>`,
  );
  const excluded = (contract.variantMatrix?.excludedCombinations ?? []).map(
    (x) =>
      `<code>${esc(
        Object.entries(x)
          .filter(([k]) => k !== 'reason')
          .map(([k, v]) => `${k}=${v}`)
          .join(', '),
      )}</code>: ${esc(x.reason ?? '')}`,
  );
  const variantsHtml =
    variantLists.length || excluded.length
      ? `
<h2>Variants</h2>
${variantLists.join('\n')}
${excluded.length ? `<h3>Excluded combinations</h3>${list(excluded)}` : ''}
`
      : '';

  const a = contract.accessibility ?? {};
  const a11yBits = [];
  if (a.role) {
    a11yBits.push(
      `<p><strong>Role:</strong> <code>${esc(a.native ? `${a.role} (native ${a.native})` : a.role)}</code></p>`,
    );
  }
  if (a.accessibleNameSource) {
    a11yBits.push(`<p><strong>Accessible name:</strong> ${esc(a.accessibleNameSource)}</p>`);
  }
  if (a.targetSize) {
    a11yBits.push(`<p><strong>Target size:</strong> ${esc(a.targetSize)}</p>`);
  }
  const keyboard = Object.entries(a.keyboard ?? {}).map(
    ([key, behavior]) => `<code>${esc(key)}</code>: ${esc(behavior)}`,
  );
  const aria = (a.aria ?? []).map(esc);
  const wcag = (a.wcag ?? []).map((c) => `<code>${esc(c)}</code>`);
  const a11yHtml = `
<h2>Accessibility</h2>
${a11yBits.join('\n')}
${keyboard.length ? `<h3>Keyboard behavior</h3>${list(keyboard)}` : ''}
${aria.length ? `<h3>ARIA notes</h3>${list(aria)}` : ''}
${wcag.length ? `<h3>WCAG criteria referenced</h3>${list(wcag)}` : ''}
`;

  const deps = (contract.dependsOn ?? []).map((d) => `<code>${esc(d)}</code>`);
  const dependsHtml = deps.length
    ? `<p><strong>Depends on:</strong> ${deps.join(', ')}</p>`
    : '';

  const slug = slugFor(entry.tag);
  const content = `
${pagehead({
  eyebrow: `Component · ${esc(contract.tag)}`,
  title: esc(contract.component),
  lead: esc(contract.summary),
})}
<p class="meta-row">
  ${statusBadge(contract.status)}
  <code>&lt;${esc(contract.tag)}&gt;</code>
  <span>Tier ${esc(entry.tier)} · version ${esc(contract.version ?? '—')}</span>
</p>
<p class="link-row">
  <civic-button variant="tertiary" size="small" href="${esc(storybookUrl)}">Open in Storybook ${icons.external}</civic-button>
  <civic-button variant="ghost" size="small" href="/components/">All components</civic-button>
</p>
${preview(slug)}
<p class="notice">This page is generated from <code>spec/components/${esc(path.basename(entry.path))}/contract.json</code> and
<code>spec/registry.json</code>. The <a href="${esc(storybookUrl)}">Storybook docs story</a> is the
authoritative interactive reference.</p>
${dependsHtml}

<h2>Props</h2>
${propsTable || (hasElementProps ? '' : '<p>No props are documented in the contract.</p>')}
${elementPropsTables}

<h2>Slots</h2>
${slotsTable || '<p>No slots are documented in the contract.</p>'}

<h2>Parts</h2>
${partsTable || (hasElementParts ? '' : '<p>No shadow parts are documented in the contract.</p>')}
${elementPartsTables}
${variantsHtml}
${a11yHtml}
${whenToUse(contract)}

<h2>Links</h2>
<ul>
  <li><a href="${esc(storybookUrl)}">${esc(contract.component)} in Storybook</a> (primary interactive reference)</li>
  <li><a href="/components/">All components</a></li>
</ul>
`;

  return layout({
    title: `${contract.component} (${contract.tag})`,
    description: `${contract.component}: ${esc(contract.summary ?? '')}`,
    active: `/components/${slug}/`,
    content,
  });
}

/**
 * Loads the registry and returns [{ entry, slug, html }] for every component.
 */
export async function generateComponentPages() {
  const registry = await loadRegistry();
  const componentPages = [];
  for (const entry of registry) {
    componentPages.push({
      entry,
      slug: slugFor(entry.tag),
      html: await componentPage(entry),
    });
  }
  return { componentPages, registry };
}
