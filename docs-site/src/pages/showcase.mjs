import { loadKit } from '../kit-loader.mjs';

const kit = await loadKit('municipal-site/MunicipalSite.stories.ts');

const shell = (title, body) => `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A page of the Saint-Oradoux showcase: a fictional municipal website built only from Civic DS components. Not an official website.">
<meta name="robots" content="noindex">
<title>${title} · Saint-Oradoux (fictional demonstration)</title>
<script>try{const t=localStorage.getItem('civic-docs-theme');if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="icon" href="/assets/saint-oradoux-mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/fonts.css">
<link rel="stylesheet" href="/assets/tokens.css">
<link rel="stylesheet" href="/assets/municipal-site.css">
<link rel="stylesheet" href="/assets/showcase.css">
<script type="module" src="/assets/sketchbook.js"></script>
</head>
<body>
<a class="showcase-skip" href="#main">Skip to main content</a>
${body}
</body>
</html>
`;

export const showcasePages = kit.showcasePageList().map(({ id, title }) => ({
  slug: id === 'home' ? '' : id,
  html: shell(title, kit.renderShowcasePage(id, { base: '/showcase/', permitHref: '/patterns/permit-journey/', docsHref: '/', assetBase: '/brand/' })),
}));

export const showcaseCss = `
html, body { margin: 0; }
/* Every page fills the viewport, so the footer layer sits at the bottom of short pages too. */
body { display: flex; flex-direction: column; min-block-size: 100dvh; background: var(--civic-color-background); }
body > .ms-site { flex: 1; }
.showcase-skip { position: absolute; inset-inline-start: var(--civic-space-stack-md); inset-block-start: -10rem; z-index: var(--civic-layer-toast); padding: var(--civic-space-inset-sm) var(--civic-space-inset-md); background: var(--civic-color-primary); color: var(--civic-color-primary-foreground); }
.showcase-skip:focus { inset-block-start: 0; }
`;
