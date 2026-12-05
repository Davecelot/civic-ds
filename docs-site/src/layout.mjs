/**
 * Shared HTML shell for the Civic DS docs site.
 * Uses logical CSS properties only so pages mirror correctly in RTL,
 * system fonts only, and no client-side JavaScript.
 */

export const NAV = [
  { href: '/getting-started/', label: 'Getting started' },
  { href: '/foundations/', label: 'Foundations' },
  { href: '/components/', label: 'Components' },
  { href: '/patterns/', label: 'Patterns' },
  { href: '/accessibility/', label: 'Accessibility' },
  { href: '/localization/', label: 'Localization & RTL' },
  { href: '/theming/', label: 'Theming' },
  { href: '/releases/', label: 'Releases' },
  { href: '/governance/', label: 'Governance' },
];

const CSS = `
:root {
  color-scheme: light dark;
  --bg: #ffffff;
  --bg-soft: #f4f5f7;
  --text: #17191c;
  --text-soft: #43484f;
  --border: #c9cdd3;
  --accent: #0b4f9e;
  --accent-visited: #5b2d8e;
  --accent-text: #ffffff;
  --ok: #14602f;
  --beta: #6b4d00;
  --code-bg: #f0f1f3;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #141618;
    --bg-soft: #1e2124;
    --text: #f2f3f4;
    --text-soft: #c3c8ce;
    --border: #565c63;
    --accent: #8ab8f5;
    --accent-visited: #c4a5f0;
    --accent-text: #101418;
    --ok: #7fd79a;
    --beta: #e8c877;
    --code-bg: #26292d;
  }
}
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
}
.wrap {
  max-width: 64rem;
  margin-inline: auto;
  padding-inline: 1.25rem;
}
a { color: var(--accent); }
a:visited { color: var(--accent-visited); }
:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
  border-radius: 2px;
}
.skip-link {
  position: absolute;
  inset-inline-start: 0.75rem;
  top: -4rem;
  z-index: 10;
  padding: 0.6rem 1rem;
  background: var(--accent);
  color: var(--accent-text);
  border-radius: 0 0 0.4rem 0.4rem;
}
.skip-link:focus { top: 0; }
header.site {
  border-block-end: 1px solid var(--border);
  background: var(--bg);
}
.brand {
  display: inline-flex;
  align-items: baseline;
  gap: 0.6rem;
  padding-block: 1rem;
  font-weight: 700;
  font-size: 1.25rem;
  text-decoration: none;
  color: inherit;
}
.brand small { font-weight: 400; color: var(--text-soft); font-size: 0.8rem; }
nav.site ul {
  list-style: none;
  margin: 0;
  padding: 0 0 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
}
nav.site a {
  display: inline-block;
  padding: 0.2rem 0.35rem;
  text-decoration: none;
  color: var(--text-soft);
}
nav.site a[aria-current="page"] {
  color: var(--text);
  font-weight: 700;
  border-block-end: 3px solid var(--accent);
}
main { padding-block: 1.5rem 3rem; }
h1 { font-size: 2rem; line-height: 1.2; margin-block: 0 1rem; }
h2 { font-size: 1.35rem; margin-block: 2rem 0.6rem; }
h3 { font-size: 1.1rem; margin-block: 1.5rem 0.4rem; }
.notice {
  background: var(--bg-soft);
  border: 1px solid var(--border);
  border-inline-start: 6px solid var(--accent);
  padding: 0.75rem 1rem;
  border-radius: 0.25rem;
  margin-block: 0 2rem;
}
code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.9em;
  background: var(--code-bg);
  padding: 0.1em 0.35em;
  border-radius: 0.25rem;
  overflow-wrap: anywhere;
}
pre {
  background: var(--code-bg);
  padding: 0.75rem 1rem;
  border-radius: 0.35rem;
  overflow-x: auto;
}
pre code { padding: 0; background: none; }
table {
  border-collapse: collapse;
  width: 100%;
  font-size: 0.92rem;
}
th, td {
  text-align: start;
  border-block-end: 1px solid var(--border);
  padding: 0.4rem 0.6rem;
  vertical-align: top;
}
th { background: var(--bg-soft); font-weight: 700; }
.status {
  display: inline-block;
  padding: 0.05rem 0.5rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  font-size: 0.8rem;
  font-weight: 600;
}
.status-stable { color: var(--ok); border-color: currentColor; }
.status-beta { color: var(--beta); border-color: currentColor; }
.status-code-only { color: var(--text-soft); border-color: currentColor; }
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
  gap: 1rem;
  padding: 0;
  margin: 1rem 0;
}
.cards > li {
  list-style: none;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 1rem;
  margin: 0;
}
.cards h3 { margin: 0 0 0.35rem; }
.cards p { margin: 0; color: var(--text-soft); }
p.lead { font-size: 1.1rem; color: var(--text-soft); max-width: 46rem; }
ul.tag-list {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
  gap: 0.25rem 1.5rem;
}
ul.tag-list li { padding: 0.3rem 0; border-block-end: 1px solid var(--border); }
footer.site {
  border-block-start: 1px solid var(--border);
  padding-block: 1.5rem;
  color: var(--text-soft);
  font-size: 0.9rem;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`;

export function layout({ title, description, content, active, html = '' }) {
  const nav = NAV.map(
    (item) =>
      `<li><a href="${item.href}"${item.href === active ? ' aria-current="page"' : ''}>${item.label}</a></li>`,
  ).join('\n');

  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${description}">
<title>${title} — Civic DS</title>
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site">
  <div class="wrap">
    <a class="brand" href="/">Civic DS <small>design system</small></a>
    <nav class="site" aria-label="Main">
      <ul>
${nav}
      </ul>
    </nav>
  </div>
</header>
<main id="main" class="wrap">
${content}
</main>
<footer class="site">
  <div class="wrap">
    <p>Civic DS is open source and jurisdiction-neutral. This is pre-release documentation and is not the first public release. The repository link will be published with the first release.</p>
  </div>
</footer>
${html}
</body>
</html>
`;
}

export { CSS as siteCss };
