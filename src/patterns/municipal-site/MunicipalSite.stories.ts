import type { Meta, StoryObj } from '@storybook/web-components-vite';

import './municipal-site.css';

import markSvg from '../../../brand/saint-oradoux-mark.svg?raw';
import coursesSvg from '../../../brand/stone-courses.svg?raw';

/**
 * Pages are plain HTML strings, not lit templates, so the docs site can import
 * this module in Node and publish the same markup at /showcase/ (SB-0132).
 */

export type ShowcasePage = 'home' | 'services' | 'news' | 'news-article' | 'council' | 'contact' | 'accessibility';

export type ShowcaseOptions = {
  /** '#' links pages as in-story anchors (Storybook); a path such as '/showcase/' links real pages. */
  base?: string;
  /** Where the building-permit service lives: the Permit Journey pattern. */
  permitHref?: string;
  /** Optional link back to the documentation, added to the demonstration notice. */
  docsHref?: string;
};

type Ctx = { base: string; permitHref: string; docsHref?: string; current: ShowcasePage };

const PAGES: { id: ShowcasePage; title: string; nav?: string }[] = [
  { id: 'home', title: 'Home' },
  { id: 'services', title: 'Services', nav: 'Services' },
  { id: 'news', title: 'News', nav: 'News' },
  { id: 'news-article', title: 'Rue du Muret reopens after wall repairs' },
  { id: 'council', title: 'Council and meetings', nav: 'Council' },
  { id: 'contact', title: 'Contact the town hall', nav: 'Contact' },
  { id: 'accessibility', title: 'Accessibility statement' },
];

const href = (c: Ctx, page: ShowcasePage) =>
  c.base === '#' ? `#${page}` : `${c.base}${page === 'home' ? '' : `${page}/`}`;

// Lucide icons (ISC), decorative.
const icon = (paths: string) =>
  `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const icons = {
  pin: icon('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
  phone: icon(
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  ),
  mail: icon('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  arrow: icon('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
};

const mark = (className: string) => markSvg.replace('<svg ', `<svg class="${className}" `);
const coursesPath = coursesSvg.match(/<path[^>]*\/>/)?.[0] ?? '';
const motif = (id: string) =>
  `<svg class="ms-motif" aria-hidden="true" focusable="false"><defs><pattern id="${id}" width="96" height="48" patternUnits="userSpaceOnUse" fill="none" stroke="currentColor" stroke-width="1">${coursesPath}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;

// ---------------------------------------------------------------------------
// Synthetic content. Every name, date and figure is invented.
// ---------------------------------------------------------------------------

const tasks: { title: string; text: string; page: ShowcasePage | 'permit' }[] = [
  {
    title: 'Book the village hall',
    text: 'Check free dates and reserve the salle des fêtes.',
    page: 'services',
  },
  {
    title: 'Report a problem on a road',
    text: 'Potholes, fallen branches, broken lights.',
    page: 'contact',
  },
  { title: 'Bin and recycling days', text: 'Collection calendar for each hamlet.', page: 'services' },
  {
    title: 'Apply for a building permit',
    text: 'Sheds, extensions, terraces and fences.',
    page: 'permit',
  },
  {
    title: 'Register to vote',
    text: 'Join the electoral roll before 31 December.',
    page: 'services',
  },
  {
    title: 'School canteen and transport',
    text: 'Enrol, pay and see this term’s menus.',
    page: 'services',
  },
];

const news: { date: string; iso: string; tag: string; title: string; text: string; page: ShowcasePage }[] = [
  {
    date: '2 December 2026',
    iso: '2026-12-02',
    tag: 'Works',
    title: 'Rue du Muret reopens after wall repairs',
    text: 'The dry-stone wall along the lane has been rebuilt by hand. The road is open again in both directions.',
    page: 'news-article',
  },
  {
    date: '26 November 2026',
    iso: '2026-11-26',
    tag: 'Community',
    title: 'Winter market moves indoors',
    text: 'From December the Saturday market runs in the village hall, 9:00 to 12:30.',
    page: 'news',
  },
  {
    date: '18 November 2026',
    iso: '2026-11-18',
    tag: 'Council',
    title: 'Summary of the November council meeting',
    text: 'Snow clearing contract renewed, new bench at the lavoir, budget timetable agreed.',
    page: 'council',
  },
  {
    date: '7 November 2026',
    iso: '2026-11-07',
    tag: 'Environment',
    title: 'Firewood permits for the communal woods',
    text: 'Residents can ask for one lot per household. Requests close on 15 January.',
    page: 'news',
  },
];

const events: { day: string; month: string; iso: string; title: string; text: string }[] = [
  { day: '12', month: 'Dec', iso: '2026-12-12', title: 'Winter market', text: 'Saturday · Village hall · 9:00–12:30' },
  {
    day: '16',
    month: 'Dec',
    iso: '2026-12-16',
    title: 'Council meeting, open to the public',
    text: 'Wednesday · Council room · 20:00',
  },
  {
    day: '9',
    month: 'Jan',
    iso: '2027-01-09',
    title: 'New Year gathering',
    text: 'Saturday · Village hall · 18:00 · All residents welcome',
  },
];

const hours: [string, string][] = [
  ['Monday', '9:00–12:00 and 14:00–17:00'],
  ['Tuesday', '9:00–12:00'],
  ['Wednesday', 'Closed'],
  ['Thursday', '9:00–12:00 and 14:00–17:00'],
  ['Friday', '9:00–12:00'],
];

const serviceGroups: {
  title: string;
  id: string;
  items: { title: string; text: string; badges: string[]; page: ShowcasePage | 'permit' }[];
}[] = [
  {
    title: 'Planning and housing',
    id: 'planning',
    items: [
      {
        title: 'Apply for a building permit',
        text: 'Garden sheds, extensions, terraces and fences.',
        badges: ['Online'],
        page: 'permit',
      },
      {
        title: 'Ask for a certificate of urbanism',
        text: 'Find out what can be built on a plot before you buy.',
        badges: ['Online', 'At the counter'],
        page: 'contact',
      },
    ],
  },
  {
    title: 'Roads, water and waste',
    id: 'roads',
    items: [
      {
        title: 'Report a problem on a road or path',
        text: 'Tell us where it is; add a photo if you can.',
        badges: ['Online'],
        page: 'contact',
      },
      {
        title: 'Bin and recycling days',
        text: 'Collection days for the village and each hamlet.',
        badges: ['Information'],
        page: 'services',
      },
      {
        title: 'Water supply and meter readings',
        text: 'Report a leak, give a meter reading, pay your bill.',
        badges: ['Online', 'By phone'],
        page: 'contact',
      },
      {
        title: 'Firewood from the communal woods',
        text: 'One lot per household each winter.',
        badges: ['At the counter'],
        page: 'news',
      },
    ],
  },
  {
    title: 'Family, school and community',
    id: 'community',
    items: [
      {
        title: 'School canteen and transport',
        text: 'Enrol your child, pay for meals and see the menus.',
        badges: ['Online'],
        page: 'contact',
      },
      {
        title: 'Book the village hall',
        text: 'For residents and local associations.',
        badges: ['Online', 'At the counter'],
        page: 'contact',
      },
      {
        title: 'Register to vote',
        text: 'Join the electoral roll or update your address.',
        badges: ['At the counter'],
        page: 'contact',
      },
    ],
  },
];

const councillors: { initials: string; name: string; role: string }[] = [
  { initials: 'CE', name: 'Camille Exemple', role: 'Mayor' },
  { initials: 'JD', name: 'Jules Démo', role: 'Deputy mayor, roads and water' },
  { initials: 'IM', name: 'Inès Modèle', role: 'Deputy mayor, school and community' },
  { initials: 'PS', name: 'Paul Spécimen', role: 'Councillor, woods and environment' },
];

const meetings: [string, string, string][] = [
  ['16 December 2026', 'Budget direction for 2027, snow clearing, village hall rates', 'Agenda published'],
  ['27 January 2027', 'Communal woods plan, school transport', 'Agenda in January'],
  ['24 March 2027', 'Vote on the 2027 budget', 'Agenda in March'],
];

// ---------------------------------------------------------------------------
// Shell
// ---------------------------------------------------------------------------

const header = (c: Ctx) => `
<header class="ms-header">
  <p class="ms-demo">Fictional demonstration built with Civic DS. This is not an official website of Saint-Oradoux-près-Crocq or of any public body.${c.docsHref ? ` <a href="${c.docsHref}">Back to the Civic DS documentation</a>` : ''}</p>
  <div class="ms-wrap ms-header__bar">
    <a class="ms-brand" href="${href(c, 'home')}"${c.current === 'home' ? ' aria-current="page"' : ''}>
      ${mark('ms-brand__mark')}
      <span class="ms-brand__text"><span class="ms-brand__name">Saint-Oradoux</span><span class="ms-brand__place">Fictional commune, Creuse</span></span>
    </a>
    <nav class="ms-nav" aria-label="Main">
      <ul>
        ${PAGES.filter((p) => p.nav)
          .map((p) => {
            const current = c.current === p.id || (p.id === 'news' && c.current === 'news-article');
            return `<li><a href="${href(c, p.id)}"${current ? ' aria-current="page"' : ''}>${p.nav}</a></li>`;
          })
          .join('')}
      </ul>
    </nav>
  </div>
</header>`;

const footer = (c: Ctx) => `
<footer class="ms-footer">
  ${motif(`ms-courses-footer-${c.current}`)}
  <div class="ms-wrap ms-footer__grid">
    <div class="ms-footer__brand">
      <p class="ms-footer__name">${mark('ms-footer__mark')} Saint-Oradoux</p>
      <p>Town hall (fictional)<br>Place du Muret<br>Phone 00 00 00 00 00<br>contact@example.org</p>
    </div>
    <nav aria-label="Footer">
      <ul class="ms-footer__links">
        <li><a href="${href(c, 'services')}">Services</a></li>
        <li><a href="${href(c, 'news')}">News</a></li>
        <li><a href="${href(c, 'council')}">Council and meetings</a></li>
        <li><a href="${href(c, 'contact')}">Contact</a></li>
        <li><a href="${href(c, 'accessibility')}">Accessibility statement</a></li>
      </ul>
    </nav>
    <div>
      <p class="ms-footer__label">About this site</p>
      <p>A demonstration built with Civic DS. Every name, event, date and figure on this site is invented.</p>
    </div>
  </div>
</footer>`;

const breadcrumb = (c: Ctx, trail: [string, ShowcasePage][], current: string) => `
<civic-breadcrumb class="ms-breadcrumb">
  <civic-breadcrumb-list>
    ${trail
      .map(
        ([label, page]) =>
          `<civic-breadcrumb-item><civic-breadcrumb-link href="${href(c, page)}">${label}</civic-breadcrumb-link></civic-breadcrumb-item><civic-breadcrumb-separator></civic-breadcrumb-separator>`,
      )
      .join('')}
    <civic-breadcrumb-item><civic-breadcrumb-page>${current}</civic-breadcrumb-page></civic-breadcrumb-item>
  </civic-breadcrumb-list>
</civic-breadcrumb>`;

const pageHead = (c: Ctx, title: string, lead: string, trail: [string, ShowcasePage][] = [['Home', 'home']]) => `
<div class="ms-pagehead">
  <div class="ms-wrap">
    ${breadcrumb(c, trail, title)}
    <h1 class="ms-title">${title}</h1>
    <civic-typography kind="lead">${lead}</civic-typography>
  </div>
</div>`;

const target = (c: Ctx, page: ShowcasePage | 'permit') => (page === 'permit' ? c.permitHref : href(c, page));

const hoursCard = (title = 'Town hall opening hours') => `
<civic-card class="ms-hours">
  <civic-card-header>
    <civic-card-title>${title}</civic-card-title>
    <civic-card-description>Place du Muret. The office is closed on public holidays.</civic-card-description>
  </civic-card-header>
  <civic-card-content>
    <dl class="ms-hours__list">
      ${hours.map(([day, time]) => `<div><dt>${day}</dt><dd>${time}</dd></div>`).join('')}
    </dl>
  </civic-card-content>
  <civic-card-footer>
    <p class="ms-contact-line">${icons.phone}<span>00 00 00 00 00</span></p>
  </civic-card-footer>
</civic-card>`;

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

const home = (c: Ctx) => {
  const searchFields = `
      <civic-input class="ms-search__input" type="search" name="q" label="Search the site" placeholder="For example: bins"></civic-input>
      <civic-button class="ms-search__button" ${c.base === '#' ? 'href="#services"' : 'type="submit"'}>Search</civic-button>`;
  return `
<section class="ms-hero" aria-labelledby="ms-hero-title">
  ${motif('ms-courses-hero')}
  <div class="ms-wrap ms-hero__inner">
    <div class="ms-hero__copy">
      <h1 id="ms-hero-title" class="ms-hero__title">What do you need from the town hall?</h1>
      <p class="ms-hero__lead">Book the hall, report a fallen branch, check bin days or apply for a permit. Online at any time, or at the counter on Place du Muret.</p>
    </div>
    ${
      c.base === '#'
        ? `<div class="ms-search" role="search" aria-label="Site">${searchFields}</div>`
        : `<form class="ms-search" role="search" aria-label="Site" action="${href(c, 'services')}" method="get">${searchFields}</form>`
    }
  </div>
</section>

<section class="ms-wrap ms-section" aria-labelledby="ms-tasks-title">
  <div class="ms-section__head">
    <h2 id="ms-tasks-title" class="ms-h2">Popular tasks</h2>
    <a class="ms-more" href="${href(c, 'services')}">All services ${icons.arrow}</a>
  </div>
  <ul class="ms-tasks">
    ${tasks.map((t) => `<li><a href="${target(c, t.page)}">${t.title}</a><span>${t.text}</span></li>`).join('')}
  </ul>
</section>

<div class="ms-wrap ms-split">
  <section class="ms-section" aria-labelledby="ms-news-title">
    <div class="ms-section__head">
      <h2 id="ms-news-title" class="ms-h2">News</h2>
      <a class="ms-more" href="${href(c, 'news')}">All news ${icons.arrow}</a>
    </div>
    <ul class="ms-news">
      ${news
        .slice(0, 3)
        .map(
          (n) => `<li>
        <p class="ms-meta"><time datetime="${n.iso}">${n.date}</time><span aria-hidden="true">·</span><span>${n.tag}</span></p>
        <h3 class="ms-news__title"><a href="${href(c, n.page)}">${n.title}</a></h3>
        <p class="ms-news__text">${n.text}</p>
      </li>`,
        )
        .join('')}
    </ul>
  </section>
  <aside class="ms-section ms-aside" aria-labelledby="ms-hours-title">
    <h2 id="ms-hours-title" class="ms-h2">Visit us</h2>
    ${hoursCard()}
  </aside>
</div>

<section class="ms-wrap ms-section" aria-labelledby="ms-events-title">
  <div class="ms-section__head">
    <h2 id="ms-events-title" class="ms-h2">What’s on</h2>
  </div>
  <civic-item-group class="ms-events">
    ${events
      .map(
        (e) => `<civic-item>
      <civic-item-media><time class="ms-date" datetime="${e.iso}"><span class="ms-date__day">${e.day}</span> <span class="ms-date__month">${e.month}</span></time></civic-item-media>
      <civic-item-content><civic-item-title>${e.title}</civic-item-title><civic-item-description>${e.text}</civic-item-description></civic-item-content>
    </civic-item>`,
      )
      .join('<civic-item-separator></civic-item-separator>')}
  </civic-item-group>
</section>`;
};

const services = (c: Ctx) => `
${pageHead(c, 'Services', 'What you can do online, by phone or at the town hall counter. Each service says how long it takes and what to bring.')}
<div class="ms-wrap ms-columns">
  <nav class="ms-toc" aria-label="Service categories">
    <p class="ms-toc__title">Categories</p>
    <ul>${serviceGroups.map((g) => `<li><a href="#${g.id}">${g.title}</a></li>`).join('')}</ul>
  </nav>
  <div class="ms-stack">
    <civic-alert>
      <civic-alert-title>Building permits, step by step</civic-alert-title>
      <civic-alert-description>The permit service is shown in full in the Permit Journey pattern: eligibility, application, payment and confirmation.</civic-alert-description>
    </civic-alert>
    ${serviceGroups
      .map(
        (g) => `<section class="ms-section" aria-labelledby="${g.id}">
      <civic-typography kind="h2" id="${g.id}">${g.title}</civic-typography>
      <civic-item-group>
        ${g.items
          .map(
            (s) => `<civic-item href="${target(c, s.page)}">
          <civic-item-content>
            <civic-item-title>${s.title}</civic-item-title>
            <civic-item-description>${s.text}</civic-item-description>
            <span class="ms-badges">${s.badges.map((b) => `<civic-badge variant="${b === 'Online' ? 'secondary' : 'ghost'}">${b}</civic-badge>`).join('')}</span>
          </civic-item-content>
        </civic-item>`,
          )
          .join('<civic-item-separator></civic-item-separator>')}
      </civic-item-group>
    </section>`,
      )
      .join('')}
  </div>
</div>`;

const newsPage = (c: Ctx) => `
${pageHead(c, 'News', 'Works, council decisions and life in the commune. New items appear here first.')}
<div class="ms-wrap ms-stack">
  <civic-item-group class="ms-news-list">
    ${news
      .map(
        (n) => `<civic-item href="${href(c, n.page)}">
      <civic-item-content>
        <civic-item-title>${n.title}</civic-item-title>
        <civic-item-description>${n.text}</civic-item-description>
        <p class="ms-meta"><civic-badge variant="secondary">${n.tag}</civic-badge><time datetime="${n.iso}">${n.date}</time></p>
      </civic-item-content>
    </civic-item>`,
      )
      .join('<civic-item-separator></civic-item-separator>')}
  </civic-item-group>
  <civic-pagination label="News pages">
    <civic-pagination-content>
      <civic-pagination-item><civic-pagination-previous href="${href(c, 'news')}"></civic-pagination-previous></civic-pagination-item>
      <civic-pagination-item><civic-pagination-link href="${href(c, 'news')}" active>1</civic-pagination-link></civic-pagination-item>
      <civic-pagination-item><civic-pagination-link href="${href(c, 'news')}">2</civic-pagination-link></civic-pagination-item>
      <civic-pagination-item><civic-pagination-next href="${href(c, 'news')}"></civic-pagination-next></civic-pagination-item>
    </civic-pagination-content>
  </civic-pagination>
</div>`;

const article = (c: Ctx) => {
  const n = news[0]!;
  return `
<div class="ms-pagehead">
  <div class="ms-wrap ms-measure">
    ${breadcrumb(
      c,
      [
        ['Home', 'home'],
        ['News', 'news'],
      ],
      n.title,
    )}
    <p class="ms-meta"><civic-badge variant="secondary">${n.tag}</civic-badge><time datetime="${n.iso}">${n.date}</time></p>
    <h1 class="ms-title">${n.title}</h1>
    <civic-typography kind="lead">${n.text}</civic-typography>
  </div>
</div>
<article class="ms-wrap ms-measure ms-article">
  <civic-typography kind="h2">What was done</civic-typography>
  <civic-typography kind="p">Thirty metres of the wall along Rue du Muret had slumped onto the lane after the autumn storms. Over four weeks a local mason rebuilt it in the traditional way, without mortar, reusing the original granite.</civic-typography>
  <civic-typography kind="p">The lane was closed to traffic during the work. Residents of the three houses beyond the wall kept access on foot at all times.</civic-typography>
  <civic-typography kind="blockquote">“Every stone went back where the plateau put it. It should stand for another hundred years.”</civic-typography>
  <civic-typography kind="h2">What happens next</civic-typography>
  <ul class="ms-list">
    <li>Speed is limited to 30 km/h on the lane until the verges have settled, about two months.</li>
    <li>The council will survey the other walls on communal land in the spring.</li>
    <li>Tell us about a damaged wall by using the road problem form.</li>
  </ul>
  <civic-alert>
    <civic-alert-title>See a problem on a road or wall?</civic-alert-title>
    <civic-alert-description>Report it online and say where it is. We reply within five working days.</civic-alert-description>
    <civic-alert-action><civic-button size="small" variant="tertiary" href="${href(c, 'contact')}">Report a problem</civic-button></civic-alert-action>
  </civic-alert>
  <civic-separator></civic-separator>
  <section aria-labelledby="ms-related-title">
    <h2 id="ms-related-title" class="ms-h3">Related news</h2>
    <civic-item-group>
      ${news
        .slice(1, 3)
        .map(
          (r) =>
            `<civic-item size="small" href="${href(c, r.page)}"><civic-item-content><civic-item-title>${r.title}</civic-item-title><civic-item-description><time datetime="${r.iso}">${r.date}</time></civic-item-description></civic-item-content></civic-item>`,
        )
        .join('')}
    </civic-item-group>
  </section>
</article>`;
};

const council = (c: Ctx) => `
${pageHead(c, 'Council and meetings', 'Eleven councillors elected by the residents run the commune. Meetings are public and anyone may attend.')}
<div class="ms-wrap ms-stack">
  <section class="ms-section" aria-labelledby="ms-council-members">
    <civic-typography kind="h2" id="ms-council-members">The mayor and deputies</civic-typography>
    <ul class="ms-people">
      ${councillors
        .map(
          (p) => `<li class="ms-person">
        <civic-avatar size="large"><civic-avatar-fallback label="${p.name}">${p.initials}</civic-avatar-fallback></civic-avatar>
        <span><span class="ms-person__name">${p.name}</span><span class="ms-person__role">${p.role}</span></span>
      </li>`,
        )
        .join('')}
    </ul>
  </section>
  <section class="ms-section" aria-labelledby="ms-council-meetings">
    <civic-typography kind="h2" id="ms-council-meetings">Next meetings</civic-typography>
    <civic-table>
      <civic-table-caption>Council meetings in the council room at 20:00</civic-table-caption>
      <civic-table-header>
        <civic-table-row><civic-table-head>Date</civic-table-head><civic-table-head>Main items</civic-table-head><civic-table-head>Papers</civic-table-head></civic-table-row>
      </civic-table-header>
      <civic-table-body>
        ${meetings.map(([d, items, papers]) => `<civic-table-row><civic-table-cell>${d}</civic-table-cell><civic-table-cell>${items}</civic-table-cell><civic-table-cell>${papers}</civic-table-cell></civic-table-row>`).join('')}
      </civic-table-body>
    </civic-table>
  </section>
  <section class="ms-section" aria-labelledby="ms-council-faq">
    <civic-typography kind="h2" id="ms-council-faq">Questions about meetings</civic-typography>
    <civic-accordion collapsible>
      <civic-accordion-item value="attend">
        <civic-accordion-trigger>Can I attend a council meeting?</civic-accordion-trigger>
        <civic-accordion-content>Yes. Meetings are public. Arrive a few minutes early; the room has twenty seats and step-free access from Place du Muret.</civic-accordion-content>
      </civic-accordion-item>
      <civic-accordion-item value="question">
        <civic-accordion-trigger>How do I ask the council a question?</civic-accordion-trigger>
        <civic-accordion-content>Write to the town hall at least a week before the meeting. The mayor reads questions from residents at the end of the agenda.</civic-accordion-content>
      </civic-accordion-item>
      <civic-accordion-item value="minutes">
        <civic-accordion-trigger>Where are the minutes published?</civic-accordion-trigger>
        <civic-accordion-content>Minutes are posted on the board outside the town hall within eight days and published in the News section.</civic-accordion-content>
      </civic-accordion-item>
    </civic-accordion>
  </section>
</div>`;

const contact = (c: Ctx) => `
${pageHead(c, 'Contact the town hall', 'Write to us, call during opening hours, or come to the counter. We reply to messages within five working days.')}
<div class="ms-wrap ms-split">
  <section class="ms-section" aria-labelledby="ms-contact-form">
    <civic-typography kind="h2" id="ms-contact-form">Send a message</civic-typography>
    <civic-alert>
      <civic-alert-title>Demonstration form</civic-alert-title>
      <civic-alert-description>This form is part of a fictional site. It does not send or store anything.</civic-alert-description>
    </civic-alert>
    <form class="ms-form" action="${href(c, 'contact')}" onsubmit="return false">
      <civic-field-set legend="About you">
        <civic-field-group>
          <civic-input name="name" label="Full name" autocomplete="name" required></civic-input>
          <civic-input name="email" type="email" label="Email address" autocomplete="email" description="We only use it to reply to you." required></civic-input>
        </civic-field-group>
      </civic-field-set>
      <civic-field-set legend="Your message">
        <civic-field-group>
          <civic-native-select name="topic" label="Topic">
            <option value="">Choose a topic</option>
            <option value="roads">Roads and paths</option>
            <option value="water">Water supply</option>
            <option value="hall">Village hall booking</option>
            <option value="school">School and canteen</option>
            <option value="other">Something else</option>
          </civic-native-select>
          <civic-textarea name="message" label="Message" description="Say where and when, if it is about a place." required></civic-textarea>
          <civic-checkbox name="copy" label="Send me a copy of this message"></civic-checkbox>
        </civic-field-group>
      </civic-field-set>
      <civic-button type="submit">Send message</civic-button>
    </form>
  </section>
  <aside class="ms-section ms-aside" aria-labelledby="ms-contact-visit">
    <h2 id="ms-contact-visit" class="ms-h2">Other ways to reach us</h2>
    <ul class="ms-contacts">
      <li>${icons.phone}<span><strong>Phone</strong> 00 00 00 00 00, during opening hours</span></li>
      <li>${icons.mail}<span><strong>Email</strong> contact@example.org</span></li>
      <li>${icons.pin}<span><strong>Address</strong> Town hall, Place du Muret</span></li>
    </ul>
    ${hoursCard('Opening hours')}
  </aside>
</div>`;

const accessibility = (c: Ctx) => `
${pageHead(c, 'Accessibility statement', 'We want everyone to be able to use this website. This statement explains how accessible it is and how to tell us about problems.')}
<div class="ms-wrap"><div class="ms-measure ms-stack">
  <civic-alert>
    <civic-alert-title>Compliance status: partially compliant (demonstration)</civic-alert-title>
    <civic-alert-description>This statement is an example. A real commune completes it after an audit of its own site.</civic-alert-description>
  </civic-alert>
  <civic-summary-list label="Statement details">
    <civic-summary-list-row question="Standard"><span slot="answer">WCAG 2.2, level AA</span></civic-summary-list-row>
    <civic-summary-list-row question="Scope"><span slot="answer">All pages of this demonstration site</span></civic-summary-list-row>
    <civic-summary-list-row question="Last reviewed"><span slot="answer">5 December 2026</span></civic-summary-list-row>
    <civic-summary-list-row question="Feedback"><span slot="answer">Town hall, contact@example.org</span><civic-button slot="action" variant="link" href="${href(c, 'contact')}" aria-label="Contact the town hall about accessibility">Contact</civic-button></civic-summary-list-row>
  </civic-summary-list>
  <civic-typography kind="h2">What works well</civic-typography>
  <ul class="ms-list">
    <li>Every page can be used with a keyboard alone, with a visible focus indicator.</li>
    <li>Text can be enlarged to 200% and the layout reflows down to 320 pixels wide.</li>
    <li>Colour is never the only way information is shown, and text contrast meets AA in light and dark modes.</li>
  </ul>
  <civic-typography kind="h2">Known limitations</civic-typography>
  <ul class="ms-list">
    <li>Council minutes published before 2026 are scanned PDF files. Ask us for an accessible copy.</li>
    <li>Some older news items link to documents from other public bodies that we cannot fix. Ask us and we will send the information another way.</li>
  </ul>
  <civic-typography kind="h2">Report a problem</civic-typography>
  <civic-typography kind="p">If something on this site is hard to use, tell us what page it was and what happened. We will reply within five working days.</civic-typography>
  <p><civic-button variant="secondary" href="${href(c, 'contact')}">Contact the town hall</civic-button></p>
</div></div>`;

const RENDER: Record<ShowcasePage, (c: Ctx) => string> = {
  home,
  services,
  news: newsPage,
  'news-article': article,
  council,
  contact,
  accessibility,
};

/** Every page in site order, with the title the docs site uses for <title>. */
export function showcasePageList() {
  return PAGES.map(({ id, title }) => ({ id, title }));
}

/** One complete page: demo notice, header, main, footer. */
export function renderShowcasePage(page: ShowcasePage, options: ShowcaseOptions = {}) {
  const c: Ctx = {
    base: options.base ?? '#',
    permitHref: options.permitHref ?? '#permit',
    docsHref: options.docsHref,
    current: page,
  };
  return `<div class="ms-site">${header(c)}<main id="main" class="ms-main" tabindex="-1">${RENDER[page](c)}</main>${footer(c)}</div>`;
}

const meta: Meta = {
  title: 'Patterns/Municipal Site',
  excludeStories: ['renderShowcasePage', 'showcasePageList'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: { inline: false, iframeHeight: 900 },
      description: {
        component:
          'A complete fictional municipal website for the Saint-Oradoux demonstration brand: home, services, news, an article, council, contact and an accessibility statement, under one header and footer. Composed from existing Civic DS components and semantic tokens only. The same markup is published on the docs site at /showcase/ (SB-0132).',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Home: Story = { render: () => renderShowcasePage('home') };
export const Services: Story = { render: () => renderShowcasePage('services') };
export const News: Story = { render: () => renderShowcasePage('news') };
export const NewsArticle: Story = { render: () => renderShowcasePage('news-article') };
export const Council: Story = { render: () => renderShowcasePage('council') };
export const Contact: Story = { render: () => renderShowcasePage('contact') };
export const AccessibilityStatement: Story = { render: () => renderShowcasePage('accessibility') };
export const HomeDark: Story = {
  name: 'Home (dark)',
  render: () => renderShowcasePage('home'),
  globals: { theme: 'dark' },
};
