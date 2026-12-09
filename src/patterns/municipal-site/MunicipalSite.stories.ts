import type { Meta, StoryObj } from '@storybook/web-components-vite';

import './municipal-site.css';

import type { PhotoId } from './media';

import type { NewsItem } from './content';

import markSvg from '../../../brand/saint-oradoux-mark.svg?raw';
import coursesSvg from '../../../brand/stone-courses.svg?raw';
import {
  accessibilityStatement,
  articleCopy,
  associations,
  associationsIntro,
  associationsOutro,
  articleBody,
  civil,
  commune,
  CONTACT,
  confirmation as confirmationCopy,
  contactTopics,
  contacts,
  contactFaq,
  councilFaq,
  councillors,
  documents,
  errorPages,
  events,
  franceServices,
  heritage,
  heritageOutro,
  hours,
  accessibilityPreferences,
  civilOrder,
  localLife,
  mayor,
  meetings,
  mairiePractical,
  nearbyPlaces,
  news,
  newsFilter,
  portal,
  portalExtras,
  searchNoResults,
  serviceGroups,
  tasks,
  topics,
  waste,
  weatherAlert,
  wasteCalendarDialog,
} from './content';
import { PHOTOS, picture } from './media';

/**
 * Pages are plain HTML strings, not lit templates, so the docs site can import
 * this module in Node and publish the same markup at /showcase/ (SB-0132).
 * The content lives in ./content.ts so it can be read and reviewed on its own.
 */

export type ShowcasePage =
  | 'home'
  | 'services'
  | 'news'
  | 'news-2'
  | 'news-article'
  | 'news-article-2'
  | 'news-article-3'
  | 'news-article-4'
  | 'news-article-5'
  | 'news-article-6'
  | 'news-article-7'
  | 'news-article-8'
  | 'news-article-9'
  | 'news-article-10'
  | 'council'
  | 'documents'
  | 'civil'
  | 'waste'
  | 'mairie'
  | 'portal'
  | 'associations'
  | 'heritage'
  | 'contact'
  | 'accessibility'
  | 'search'
  | 'confirmation'
  | 'not-found'
  | 'server-error';

/** Service-pattern pieces the docs site previews on its own pages (SB-0137 Phase 4). */
export type ShowcaseFragment = 'news-cards' | 'directory' | 'no-results' | 'success' | 'not-found' | 'server-error';

export type ShowcaseOptions = {
  /** '#' links pages as in-story anchors (Storybook); a path such as '/showcase/' links real pages. */
  base?: string;
  /** Where the building-permit service lives: the Permit Journey pattern. */
  permitHref?: string;
  /** Optional link back to the documentation, added to the demonstration notice. */
  docsHref?: string;
  /** Where brand/ is served: '' in Storybook (staticDirs serves brand/ at the root), '/brand/' on the docs site. */
  assetBase?: string;
};

type Ctx = { base: string; permitHref: string; docsHref?: string; assetBase: string; current: ShowcasePage };

/** Heading level for a fragment: 1 on its own page, lower inside a documentation page. */
type Level = 1 | 2 | 3 | 4;
const h = (level: Level, className: string, text: string, id = '') =>
  `<h${level}${id ? ` id="${id}"` : ''} class="${className}">${text}</h${level}>`;

/** The article page ids, newest first, matching the news items (see content.ts). */
const ARTICLE_IDS = news.map((n) => n.page);

const PAGES: { id: ShowcasePage; title: string; nav?: string }[] = [
  { id: 'home', title: 'Home' },
  { id: 'services', title: 'Services', nav: 'Services' },
  { id: 'news', title: 'News', nav: 'News' },
  { id: 'news-2', title: 'News — page 2' },
  ...news.map((n) => ({ id: n.page, title: n.title })),
  { id: 'council', title: 'Council and meetings', nav: 'Council' },
  { id: 'documents', title: 'Official notices and documents' },
  { id: 'civil', title: 'Civil registry (état civil)' },
  { id: 'waste', title: 'Waste and recycling' },
  { id: 'mairie', title: 'Town hall and contacts' },
  { id: 'portal', title: 'E-services portal', nav: 'Portal' },
  { id: 'associations', title: 'Associations' },
  { id: 'heritage', title: 'Heritage and environment' },
  { id: 'contact', title: 'Contact the town hall', nav: 'Contact' },
  { id: 'accessibility', title: 'Accessibility statement' },
  { id: 'search', title: 'Search results' },
  { id: 'confirmation', title: 'Message sent' },
  { id: 'not-found', title: 'Page not found' },
  { id: 'server-error', title: 'Sorry, there is a problem with the service' },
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
const arrowIcon = icons.arrow.replace('<svg ', '<svg class="ms-arrow" ');

/** Disclosure chevron for the FAQ Collapsibles: a direct slotted child marked
 *  data-indicator, which the trigger turns with the open state (contract). */
const chevron = `<svg class="ms-faq__chevron" data-indicator aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;

const mark = (className: string) => markSvg.replace('<svg ', `<svg class="${className}" `);
const coursesPath = coursesSvg.match(/<path[^>]*\/>/)?.[0] ?? '';
const motif = (id: string) =>
  `<svg class="ms-motif" aria-hidden="true" focusable="false"><defs><pattern id="${id}" width="96" height="48" patternUnits="userSpaceOnUse" fill="none" stroke="currentColor" stroke-width="1">${coursesPath}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;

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
            const current = c.current === p.id || (p.id === 'news' && (c.current === 'news-2' || c.current.startsWith('news-article')));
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
      <p>Town hall (fictional)<br>${CONTACT.address}<br>Phone ${CONTACT.phone}<br>${CONTACT.email}</p>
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

/** A courtesy credit for a CC0 photo: small, visible text, never over the picture (SB-0137). */
const credit = (id: PhotoId, className = 'ms-credit') => `<p class="${className}">${PHOTOS[id].credit}</p>`;

// ---------------------------------------------------------------------------
// Service-pattern pieces (SB-0137 Phase 4), shared by the pages and the docs site.
// ---------------------------------------------------------------------------

/** News as cards. A photo when the item has one (4:3, decorative next to the headline); otherwise the
 *  news-placeholder spot (L2) on the illustration surface, never the motif in a content slot. The list
 *  shows the newest four by default; the second page passes its own slice (see the listing below). */
const newsCards = (c: Ctx, level: Level, items: NewsItem[] = news.slice(0, 4)) => `
<ul class="ms-cards">
  ${items
    .map(
      (n) => `<li>
    <civic-card class="ms-card">
      <civic-card-media ratio="4/3">${
        n.photo
          ? `${picture(n.photo, { base: c.assetBase, alt: '', sizes: '(min-width: 64em) 36ch, (min-width: 40em) 50vw, 100vw' })}<span slot="credit">${PHOTOS[n.photo].credit}</span>`
          : `<div class="ms-card__placeholder"><civic-illustration asset="spot/news-placeholder" size="small"></civic-illustration></div>`
      }</civic-card-media>
      <civic-card-header>
        <p class="ms-meta"><civic-badge variant="secondary">${n.tag}</civic-badge><time datetime="${n.iso}">${n.date}</time></p>
        <civic-card-title>${h(level, 'ms-card__title', `<a class="ms-card__link" href="${href(c, n.page)}">${n.title}</a>`)}</civic-card-title>
        <civic-card-description>${n.text}</civic-card-description>
      </civic-card-header>
    </civic-card>
  </li>`,
    )
    .join('')}
</ul>`;

/** Service directory: pictograms (L1), the whole tile is the link's target, the arrow stays put. */
const directory = (c: Ctx) => `
<ul class="ms-directory">
  ${topics
    .map(
      (t) => `<li class="ms-directory__item">
    <civic-illustration asset="pictogram/${t.pictogram}" size="small"></civic-illustration>
    <span class="ms-directory__text"><a class="ms-directory__link" href="${t.to.startsWith('#') ? t.to : target(c, t.to as ShowcasePage | 'permit')}">${t.title}</a><span>${t.text}</span></span>
    ${arrowIcon}
  </li>`,
    )
    .join('')}
</ul>`;

/** Search with nothing found: a spot (L2), the reason in words, and a way on. */
const noResults = (c: Ctx, query = searchNoResults.defaultQuery) => `
<civic-empty class="ms-empty">
  <civic-empty-header>
    <civic-empty-media><civic-illustration asset="spot/no-results" size="small"></civic-illustration></civic-empty-media>
    <civic-empty-title>No pages match “${query}”</civic-empty-title>
    <civic-empty-description>${searchNoResults.hintBefore} <a href="${href(c, 'services')}">${searchNoResults.servicesLink}</a>.</civic-empty-description>
  </civic-empty-header>
  <civic-empty-content><civic-button variant="secondary" href="${href(c, 'contact')}">${searchNoResults.button}</civic-button></civic-empty-content>
</civic-empty>`;

/** Confirmation panel: the success spot (L2) and the page's single 300ms arrival (arrive: false in previews). */
const success = (c: Ctx, level: Level, arrive = true) => `
<div class="ms-confirm${arrive ? ' ms-arrive' : ''}">
  <civic-illustration asset="spot/success" size="small"></civic-illustration>
  <div class="ms-confirm__text">
    ${h(level, 'ms-title', confirmationCopy.title)}
    <p class="ms-confirm__ref">${confirmationCopy.referenceLabel}<strong>${confirmationCopy.reference}</strong></p>
  </div>
</div>
<div class="ms-confirm__next">
  ${`<civic-typography kind="h${Math.min(level + 1, 4)}">${confirmationCopy.nextTitle}</civic-typography>`}
  <p>${confirmationCopy.copySent}</p>
  <p>${confirmationCopy.urgentBefore} <a href="${href(c, 'contact')}">${confirmationCopy.urgentLink}</a> ${confirmationCopy.urgentAfter}</p>
  <p><civic-button variant="secondary" href="${href(c, 'home')}">${confirmationCopy.backHome}</civic-button></p>
</div>`;

/** 404: plain words, no humour; a spot (L2) beside them; ways on. */
const notFound = (c: Ctx, level: Level) => `
<div class="ms-error">
  <civic-illustration asset="spot/not-found" size="small"></civic-illustration>
  <div class="ms-error__text">
    ${h(level, 'ms-title', errorPages.notFound.title)}
    <p>${errorPages.notFound.typed}</p>
    <p>${errorPages.notFound.pasted}</p>
    <p>${errorPages.notFound.waysOnBefore} <a href="${href(c, 'search')}">${errorPages.notFound.searchLink}</a>, ${errorPages.notFound.homeIntro} <a href="${href(c, 'home')}">${errorPages.notFound.homeLink}</a> ${errorPages.notFound.servicesIntro} <a href="${href(c, 'services')}">${errorPages.notFound.servicesLink}</a>.</p>
  </div>
</div>`;

/** 500: the most serious state stays text only (L0) and says what still works. */
const serverError = (c: Ctx, level: Level) => `
<div class="ms-error ms-error--text">
  <div class="ms-error__text">
    ${h(level, 'ms-title', errorPages.serverError.title)}
    <p>${errorPages.serverError.tryAgain}</p>
    <p>${errorPages.serverError.callBefore} <a href="${href(c, 'contact')}">${errorPages.serverError.hoursLink}</a>, ${errorPages.serverError.counterAfter}</p>
    <p><civic-button variant="secondary" href="${href(c, 'home')}">${errorPages.serverError.homeButton}</civic-button></p>
  </div>
</div>`;

const hoursCard = (title = 'Town hall opening hours') => `
<civic-card class="ms-hours">
  <civic-card-header>
    <civic-card-title>${title}</civic-card-title>
    <civic-card-description>${CONTACT.address}. The office is closed on public holidays.</civic-card-description>
  </civic-card-header>
  <civic-card-content>
    <dl class="ms-hours__list">
      ${hours.map(([day, time]) => `<div><dt>${day}</dt><dd>${time}</dd></div>`).join('')}
    </dl>
  </civic-card-content>
  <civic-card-footer>
    <p class="ms-contact-line">${icons.phone}<span>${CONTACT.phone}</span></p>
  </civic-card-footer>
</civic-card>`;

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

/** The weather alert as the full-width danger banner, attached to the top of the hero band: pictogram
 *  (L1, outside the link), one short line read as title then description, and the way to the details.
 *  The band supplies the full-bleed surface and the shared wrap alignment; the component supplies the
 *  role (danger → alert), and like the demonstration notice it is never dismissible. */
const alertBar = (c: Ctx) => `
<div class="ms-alert-band"><div class="ms-wrap">
<civic-alert class="ms-alert-banner" feedback="danger" layout="banner">
  <!-- No weather pictogram exists yet; pictogram/news is the deliberate temporary stand-in. -->
  <civic-illustration asset="pictogram/news" size="small" slot="icon" aria-hidden="true"></civic-illustration>
  <civic-alert-title>${weatherAlert.barTitle}</civic-alert-title>
  <civic-alert-description>${weatherAlert.barDetail}</civic-alert-description>
  <civic-alert-action><a href="${href(c, 'services')}">${weatherAlert.barLink}${arrowIcon}</a></civic-alert-action>
</civic-alert>
</div></div>`;

/** Link the landscape paragraph's street reference only when it is present; return the paragraph
 *  unchanged rather than silently rendering an empty paragraph. */
const heritageLandscapeSecond = (c: Ctx) => {
  const paragraph = heritage.landscape.paragraphs[1];
  if (!paragraph?.includes('the autumn work on Rue du Muret')) return paragraph ?? '';
  return paragraph.replace(
    'the autumn work on Rue du Muret',
    `the autumn work on <a href="${href(c, heritage.landscape.link.page)}">Rue du Muret</a>`,
  );
};

const home = (c: Ctx) => {
  const searchFields = `
      <civic-input class="ms-search__input" type="search" name="q" label="Search the site" placeholder="For example: bins"></civic-input>
      <civic-button class="ms-search__button" ${c.base === '#' ? 'href="#search"' : 'type="submit"'}>Search</civic-button>`;
  return `
${alertBar(c)}
<section class="ms-hero civic-stone-edge" aria-labelledby="ms-hero-title">
  <div class="ms-wrap ms-hero__inner">
    <div class="ms-hero__copy">
      <h1 id="ms-hero-title" class="ms-hero__title">What do you need from the town hall?</h1>
      <p class="ms-hero__lead">Book the hall, report a fallen branch, check bin days or apply for a permit. Online at any time, or at the counter at ${CONTACT.address}.</p>
    </div>
    ${
      c.base === '#'
        ? `<div class="ms-search" role="search" aria-label="Site">${searchFields}</div>`
        : `<form class="ms-search" role="search" aria-label="Site" action="${href(c, 'search')}" method="get">${searchFields}</form>`
    }
  </div>
</section>
<div class="ms-hero-photo">
  ${picture('village-street', { base: c.assetBase, alt: '', sizes: '100vw', lazy: false, className: 'ms-photo' })}
  <div class="ms-wrap">${credit('village-street')}</div>
</div>

<section class="ms-wrap ms-section" aria-labelledby="ms-tasks-title">
  <div class="ms-section__head">
    <civic-typography kind="h2" id="ms-tasks-title">Popular tasks</civic-typography>
    <a class="ms-more" href="${href(c, 'services')}">All services ${icons.arrow}</a>
  </div>
  <ul class="ms-tasks">
    ${tasks.map((t) => `<li><a href="${target(c, t.page)}">${t.title}</a><span>${t.text}</span></li>`).join('')}
  </ul>
</section>

<div class="ms-wrap ms-split">
  <section class="ms-section" aria-labelledby="ms-news-title">
    <div class="ms-section__head">
      <civic-typography kind="h2" id="ms-news-title">News</civic-typography>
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
    <civic-typography kind="h2" id="ms-hours-title">Visit us</civic-typography>
    ${hoursCard()}
  </aside>
</div>

<section class="ms-wrap ms-section" aria-labelledby="ms-events-title">
  <div class="ms-section__head">
    <civic-typography kind="h2" id="ms-events-title">What’s on</civic-typography>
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
${pageHead(c, 'Services', 'What you can do online, by phone or at the town hall counter.')}
<section class="ms-wrap ms-section" aria-labelledby="ms-topics-title">
  <civic-typography kind="h2" id="ms-topics-title">Browse by topic</civic-typography>
  ${directory(c)}
</section>
<div class="ms-wrap">
  <div class="ms-stack">
    <civic-alert feedback="danger">
      <civic-alert-title>${weatherAlert.title}</civic-alert-title>
      <civic-alert-description>${weatherAlert.text}</civic-alert-description>
    </civic-alert>
    <civic-alert>
      <civic-alert-title>Building permits, step by step</civic-alert-title>
      <civic-alert-description>The permit service is shown in full in the Permit Journey pattern: eligibility, application, payment and confirmation.</civic-alert-description>
    </civic-alert>
    <section class="ms-section" aria-labelledby="ms-categories-title">
      <civic-typography kind="h2" id="ms-categories-title">Services by category</civic-typography>
      <civic-tabs class="ms-cattabs" orientation="vertical" aria-label="Service categories">
        <civic-tabs-list aria-label="Service categories">
          ${serviceGroups.map((g) => `<civic-tabs-trigger value="${g.id}">${g.title}</civic-tabs-trigger>`).join('')}
        </civic-tabs-list>
        ${serviceGroups
          .map(
            (g) => `<civic-tabs-content value="${g.id}" class="ms-cattabs__panel">
          <civic-typography kind="h3" id="${g.id}">${g.title}</civic-typography>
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
        </civic-tabs-content>`,
          )
          .join('')}
      </civic-tabs>
    </section>
  </div>
</div>`;

/** The news listing: the newest four on page one, the remaining six on page two. The pagination is
 *  navigation between the two addresses; the ends have no previous or next (civic-pagination contract). */
const newsPagination = (c: Ctx, page: 1 | 2) => `
<civic-pagination label="News pages">
  <civic-pagination-content>
    ${page === 2 ? `<civic-pagination-item><civic-pagination-previous href="${href(c, 'news')}"></civic-pagination-previous></civic-pagination-item>` : ''}
    <civic-pagination-item><civic-pagination-link href="${href(c, 'news')}"${page === 1 ? ' active' : ''}>1</civic-pagination-link></civic-pagination-item>
    <civic-pagination-item><civic-pagination-link href="${href(c, 'news-2')}"${page === 2 ? ' active' : ''}>2</civic-pagination-link></civic-pagination-item>
    ${page === 1 ? `<civic-pagination-item><civic-pagination-next href="${href(c, 'news-2')}"></civic-pagination-next></civic-pagination-item>` : ''}
  </civic-pagination-content>
</civic-pagination>`;

const newsPage = (c: Ctx) => `
${pageHead(c, 'News', 'Works, council decisions and life in the commune. New items appear here first.')}
<div class="ms-wrap ms-stack">
  <div class="ms-filter">
    <civic-toggle-group class="ms-filter__chips" selection="single" value="all" aria-label="${newsFilter.label}">
      ${newsFilter.options.map((o) => `<civic-toggle-group-item value="${o.value}">${o.label}</civic-toggle-group-item>`).join('')}
    </civic-toggle-group>
    <p class="ms-meta">${newsFilter.note}</p>
  </div>
  ${newsCards(c, 2, news.slice(0, 4))}
  ${newsPagination(c, 1)}
</div>`;

const newsPage2 = (c: Ctx) => `
${pageHead(c, 'News — page 2', 'Older news from the commune. The newest items are on the first page.')}
<div class="ms-wrap ms-stack">
  ${newsCards(c, 2, news.slice(4, 10))}
  ${newsPagination(c, 2)}
</div>`;

/** An article page: breadcrumb, metadata, a photo from the ledger (L3) or the news-placeholder spot
 *  (L2) when the subject has none, the body sections, and related links to real topical pages.
 *  The first article keeps its own lead figure and prose (articleBody in content.ts). */
const article = (c: Ctx, index: number) => {
  const n = news[index]!;
  const copy = n.page === 'news-article' ? null : articleCopy[n.page];
  const sections = n.page === 'news-article'
    ? [
        { title: articleBody.whatDoneTitle, paragraphs: [articleBody.whatDone[0]!, articleBody.whatDone[1]!] },
      ]
    : copy!.sections;
  const list = n.page === 'news-article' ? { title: articleBody.nextTitle, items: articleBody.nextItems } : copy!.list;
  const related = n.page === 'news-article'
    ? [
        { label: 'the woods and the dry-stone landscape', page: 'heritage' as const },
        { label: 'official notices and documents', page: 'documents' as const },
      ]
    : copy!.related;
  const figure =
    n.page === 'news-article'
      ? `<figure class="ms-figure">
      ${picture('hands-mason', { base: c.assetBase, sizes: '(min-width: 48em) 76ch, 100vw', className: 'ms-photo' })}
      <figcaption>Every stone is shaped and placed by hand.${credit('hands-mason')}</figcaption>
    </figure>`
      : copy!.photo
        ? `<figure class="ms-figure">
      ${picture(copy!.photo.id, { base: c.assetBase, sizes: '(min-width: 48em) 76ch, 100vw', className: 'ms-photo' })}
      <figcaption>${copy!.photo.caption}${credit(copy!.photo.id)}</figcaption>
    </figure>`
        : `<div class="ms-card__placeholder ms-article__spot"><civic-illustration asset="spot/news-placeholder" size="small"></civic-illustration></div>`;
  return `
<div class="ms-pagehead">
  <div class="ms-wrap"><div class="ms-measure">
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
  </div></div>
</div>
<div class="ms-wrap"><article class="ms-measure ms-article">
  ${figure}
  ${sections
    .map(
      (s) => `<civic-typography kind="h2">${s.title}</civic-typography>
  ${s.paragraphs.map((p) => `<civic-typography kind="p">${p}</civic-typography>`).join('\n  ')}`,
    )
    .join('\n  ')}
  ${n.page === 'news-article' ? `<civic-typography kind="blockquote">${articleBody.quote}</civic-typography>` : ''}
  ${
    list
      ? `<civic-typography kind="h2">${list.title}</civic-typography>
  <ul class="ms-list">
    ${list.items.map((li) => `<li>${li}</li>`).join('')}
  </ul>`
      : ''
  }
  ${
    n.page === 'news-article'
      ? `<civic-alert>
    <civic-alert-title>See a problem on a road or wall?</civic-alert-title>
    <civic-alert-description>Report it online and say where it is. We reply within five working days.</civic-alert-description>
    <civic-alert-action><civic-button size="small" variant="tertiary" href="${href(c, 'contact')}">Report a problem</civic-button></civic-alert-action>
  </civic-alert>`
      : ''
  }
  <civic-separator></civic-separator>
  <section aria-labelledby="ms-related-title">
    <h2 id="ms-related-title" class="ms-h3">Related information</h2>
    <civic-item-group>
      ${related
        .map(
          (r) =>
            `<civic-item size="small" href="${href(c, r.page)}"><civic-item-content><civic-item-title>${r.label}</civic-item-title></civic-item-content></civic-item>`,
        )
        .join('')}
    </civic-item-group>
  </section>
</article></div>`;
};

const council = (c: Ctx) => `
${pageHead(c, 'Council and meetings', 'Eleven councillors elected by the residents run the commune. Meetings are public and anyone may attend.')}
<div class="ms-wrap ms-stack">
  <section class="ms-section" aria-labelledby="ms-council-members">
    <civic-typography kind="h2" id="ms-council-members">The council</civic-typography>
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
  <section class="ms-section" aria-labelledby="ms-council-commune">
    <civic-typography kind="h2" id="ms-council-commune">The commune in figures</civic-typography>
    <civic-summary-list label="Commune facts">
      <civic-summary-list-row question="Commune"><span slot="answer">${commune.name}</span></civic-summary-list-row>
      <civic-summary-list-row question="INSEE and postal codes"><span slot="answer">${commune.insee} · ${commune.postalCode}</span></civic-summary-list-row>
      <civic-summary-list-row question="Location"><span slot="answer">Canton d’Auzances, arrondissement d’Aubusson, ${commune.department}, ${commune.region}</span></civic-summary-list-row>
      <civic-summary-list-row question="Population"><span slot="answer">${commune.population} inhabitants (${commune.populationSource} ${commune.populationYear})</span></civic-summary-list-row>
      <civic-summary-list-row question="Area and altitude"><span slot="answer">${commune.areaKm2} km², ${commune.altitudeMetres} · loi Montagne</span></civic-summary-list-row>
      <civic-summary-list-row question="Neighbours"><span slot="answer">${commune.neighbours.join(', ')}</span></civic-summary-list-row>
      <civic-summary-list-row question="Intercommunalité"><span slot="answer">${commune.intercommunality.name} (${commune.intercommunality.kind}). ${commune.intercommunality.plan}</span></civic-summary-list-row>
      <civic-summary-list-row question="Water"><span slot="answer">${commune.water}</span></civic-summary-list-row>
    </civic-summary-list>
    <civic-typography kind="h3">Life in the commune</civic-typography>
    <ul class="ms-list">
      ${localLife.map((line) => `<li>${line}</li>`).join('')}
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
      ${councilFaq.map(
        (f) => `<civic-accordion-item value="${f.value}">
        <civic-accordion-trigger>${f.question}</civic-accordion-trigger>
        <civic-accordion-content>${f.answer}</civic-accordion-content>
      </civic-accordion-item>`,
      ).join('')}
    </civic-accordion>
  </section>
</div>`;

const wastePage = (c: Ctx) => `
${pageHead(c, 'Waste and recycling', 'Bin days, the glass drop points, the nearest déchèteries and how to throw away less.')}
<div class="ms-wrap ms-stack">
  <civic-alert>
    <civic-alert-title>Waste is managed by the communauté de communes</civic-alert-title>
    <civic-alert-description>Household collection and the déchèteries are organised by the ${waste.operator} (EPCI). The town hall passes the information on and helps you reach them.</civic-alert-description>
  </civic-alert>
  <section class="ms-section" aria-labelledby="ms-waste-calendar">
    <civic-typography kind="h2" id="ms-waste-calendar">Collection calendar</civic-typography>
    <div class="ms-table-scroll" role="region" aria-label="What goes out, on which day" tabindex="0">
    <civic-table>
      <civic-table-caption>What goes out, on which day</civic-table-caption>
      <civic-table-header>
        <civic-table-row><civic-table-head>When</civic-table-head><civic-table-head>What</civic-table-head><civic-table-head>How often</civic-table-head></civic-table-row>
      </civic-table-header>
      <civic-table-body>
        ${waste.schedule
          .map(([when, what, how]) => `<civic-table-row><civic-table-cell>${when}</civic-table-cell><civic-table-cell>${what}</civic-table-cell><civic-table-cell>${how}</civic-table-cell></civic-table-row>`)
          .join('')}
      </civic-table-body>
    </civic-table>
    </div>
    <civic-dialog>
      <civic-dialog-trigger><civic-button variant="secondary">${wasteCalendarDialog.open}</civic-button></civic-dialog-trigger>
      <civic-dialog-content>
        <civic-dialog-header>
          <civic-dialog-title>${wasteCalendarDialog.title}</civic-dialog-title>
          <civic-dialog-description>${wasteCalendarDialog.description}</civic-dialog-description>
        </civic-dialog-header>
        ${wasteCalendarDialog.paragraphs.map((p) => `<civic-typography kind="p">${p}</civic-typography>`).join('\n        ')}
        <civic-dialog-footer>
          <civic-dialog-close><civic-button variant="secondary">${wasteCalendarDialog.close}</civic-button></civic-dialog-close>
        </civic-dialog-footer>
      </civic-dialog-content>
    </civic-dialog>
    <civic-typography kind="h3">Glass drop points</civic-typography>
    <ul class="ms-list">
      ${waste.glass.map((g) => `<li>${g}</li>`).join('')}
    </ul>
    <civic-typography kind="p">Glass is never collected at the kerb; use the containers above, rinsed with the lids apart.</civic-typography>
  </section>
  <section class="ms-section" aria-labelledby="ms-waste-centres">
    <civic-typography kind="h2" id="ms-waste-centres">The nearest déchèteries</civic-typography>
    <civic-item-group>
      ${waste.centres
        .map(
          (p) => `<civic-item>
        <civic-item-media><civic-illustration asset="pictogram/waste" size="small"></civic-illustration></civic-item-media>
        <civic-item-content><civic-item-title>${p.name}</civic-item-title><civic-item-description>${p.distance} from the town hall · ${p.hours}</civic-item-description></civic-item-content>
      </civic-item>`,
        )
        .join('<civic-item-separator></civic-item-separator>')}
    </civic-item-group>
    <civic-typography kind="p">${waste.centresNote}</civic-typography>
  </section>
  <section class="ms-section" aria-labelledby="ms-waste-tips">
    <civic-typography kind="h2" id="ms-waste-tips">Throw away less</civic-typography>
    <civic-accordion collapsible>
      ${waste.tips
        .map(
          ([title, detail], i) => `<civic-accordion-item value="tip-${i}">
        <civic-accordion-trigger>${title}</civic-accordion-trigger>
        <civic-accordion-content>${detail}</civic-accordion-content>
      </civic-accordion-item>`,
        )
        .join('')}
    </civic-accordion>
  </section>
</div>`;

/** Documents page: a labelled filter that searches nothing (like the contact form), the published
 *  documents in a table, the demo empty panel, and the official notices as items. The pictogram
 *  sits outside the links (L1 rule); no notices link anywhere, so nothing to guard. */
const documentsPage = (c: Ctx) => `
${pageHead(c, 'Official notices and documents', 'What the commune must publish: budget, council minutes, arrêtés, notices and the bulletin municipal.')}
<div class="ms-wrap ms-stack">
  <section class="ms-section" aria-labelledby="ms-documents-library">
    <civic-typography kind="h2" id="ms-documents-library">Documents</civic-typography>
    <form class="ms-search ms-search--page" role="search" aria-label="Documents" onsubmit="return false">
      <civic-native-select class="ms-search__input" name="type" label="${documents.filterLabel}">
        ${documents.filterTypes.map((t, i) => `<option value="${t.toLowerCase()}"${i === 0 ? ' selected' : ''}>${t}</option>`).join('')}
      </civic-native-select>
      <civic-button class="ms-search__button" ${c.base === '#' ? 'href="#documents"' : 'type="submit"'}>Filter</civic-button>
    </form>
    <p class="ms-meta">${documents.filterNote}</p>
    <civic-table>
      <civic-table-caption>Documents published in 2026–2027</civic-table-caption>
      <civic-table-header>
        <civic-table-row><civic-table-head>Type</civic-table-head><civic-table-head>Title</civic-table-head><civic-table-head>Published</civic-table-head><civic-table-head>Size</civic-table-head></civic-table-row>
      </civic-table-header>
      <civic-table-body>
        ${documents.library
          .map(
            ([type, title, published, size]) =>
              `<civic-table-row><civic-table-cell><civic-badge variant="secondary">${type}</civic-badge></civic-table-cell><civic-table-cell>${title}</civic-table-cell><civic-table-cell>${published}</civic-table-cell><civic-table-cell>${size}</civic-table-cell></civic-table-row>`,
          )
          .join('')}
      </civic-table-body>
    </civic-table>
  </section>
  <civic-empty class="ms-empty">
    <civic-empty-header>
      <civic-empty-media><civic-illustration asset="spot/no-results" size="small"></civic-illustration></civic-empty-media>
      <civic-empty-title>${documents.empty.title}</civic-empty-title>
      <civic-empty-description>${documents.empty.text}</civic-empty-description>
    </civic-empty-header>
    <civic-empty-content><civic-button variant="secondary" href="${href(c, 'contact')}">Ask the town hall</civic-button></civic-empty-content>
  </civic-empty>
  <section class="ms-section" aria-labelledby="ms-documents-notices">
    <civic-typography kind="h2" id="ms-documents-notices">Official notices (notices publiées)</civic-typography>
    <civic-typography kind="p">${documents.noticesIntro}</civic-typography>
    <civic-item-group>
      ${documents.notices
        .map(
          ([notice, published, text]) => `<civic-item>
        <civic-item-media><civic-illustration asset="pictogram/document" size="small"></civic-illustration></civic-item-media>
        <civic-item-content><civic-item-title>${notice}</civic-item-title><civic-item-description>Published <time>${published}</time> · ${text}</civic-item-description></civic-item-content>
      </civic-item>`,
        )
        .join('<civic-item-separator></civic-item-separator>')}
    </civic-item-group>
  </section>
</div>`;

/** Civil registry: the counter-first framing with the service-public.fr demo link, one démarche
 *  each with its documents in the Accordion, and the mairie-of-your-domicile note that reaches the
 *  neighbouring communes through nearbyPlaces (no duplicated data). */
const civilPage = (c: Ctx) => `
${pageHead(c, 'Civil registry (état civil)', 'Births, marriages, deaths, PACS and the recensement: what the mairie does, and what to bring.')}
<div class="ms-wrap ms-stack">
  <civic-alert>
    <civic-alert-title>It is done at the mairie</civic-alert-title>
    <civic-alert-description>${civil.onlineNote.replace(
      '{service-public.fr}',
      `<a href="https://www.service-public.fr" rel="noopener">service-public.fr</a>`,
    )} ${civil.contactIntro} Call ${CONTACT.phone} or write to ${CONTACT.email}.</civic-alert-description>
  </civic-alert>
  <section class="ms-section" aria-labelledby="ms-civil-steps">
    <civic-typography kind="h2" id="ms-civil-steps">What you do at the counter</civic-typography>
    <civic-item-group>
      ${civil.steps
        .map(
          (s) => `<civic-item>
        <civic-item-media><civic-illustration asset="pictogram/document" size="small"></civic-illustration></civic-item-media>
        <civic-item-content><civic-item-title>${s.title}</civic-item-title><civic-item-description>${s.text}</civic-item-description></civic-item-content>
      </civic-item>`,
        )
        .join('<civic-item-separator></civic-item-separator>')}
    </civic-item-group>
    <civic-typography kind="h3">Documents to bring</civic-typography>
    <civic-accordion collapsible>
      ${civil.steps
        .map(
          (s, i) => `<civic-accordion-item value="docs-${i}">
        <civic-accordion-trigger>${s.title}</civic-accordion-trigger>
        <civic-accordion-content><ul class="ms-list">${s.docs.map((d) => `<li>${d}</li>`).join('')}</ul></civic-accordion-content>
      </civic-accordion-item>`,
        )
        .join('')}
    </civic-accordion>
  </section>
  <section class="ms-section" aria-labelledby="ms-civil-order">
    <civic-typography kind="h2" id="ms-civil-order">Request a copy</civic-typography>
    <civic-typography kind="p">${civilOrder.intro}</civic-typography>
    <civic-stepper label="${civilOrder.stepsLabel}" orientation="vertical" size="small">
      ${civilOrder.steps.map((s) => `<civic-stepper-step state="${s.state}">${s.label}<span slot="description">${s.description}</span></civic-stepper-step>`).join('')}
    </civic-stepper>
    <form class="ms-form" action="${href(c, 'civil')}" onsubmit="return false">
      <civic-field-set legend="${civilOrder.fieldset}">
        <civic-field-group>
          <civic-radio-group name="act" aria-label="${civilOrder.actLabel}">
            ${civilOrder.acts.map((a) => `<civic-radio-group-item value="${a.value}" label="${a.label}"></civic-radio-group-item>`).join('')}
          </civic-radio-group>
          <civic-date-input name="event-date" label="${civilOrder.dateLabel}" description="${civilOrder.dateDescription}"></civic-date-input>
        </civic-field-group>
      </civic-field-set>
      <civic-button type="submit">Send the request</civic-button>
      <p class="ms-meta">${civilOrder.note}</p>
    </form>
  </section>
  <section class="ms-section" aria-labelledby="ms-civil-domicile">
    <civic-typography kind="h2" id="ms-civil-domicile">Delivered by the mairie of your domicile</civic-typography>
    <civic-typography kind="p">${civil.domicileNote}</civic-typography>
    <div class="ms-stack">
      ${nearbyPlaces.map((p) => `<p><strong>${p.name}</strong> (${p.distance}): ${p.items.join(' · ')}</p>`).join('')}
    </div>
  </section>
</div>`;

/** Town hall page: the practical-information Sidebar (opening hours and the way to the pages
 *  residents ask for), then the contacts and the mayor. The sidebar is a navigation landmark
 *  named by its label; with collapsible="none" it never hides on wide screens, and the trigger
 *  (hidden there by the contract) opens it as a drawer on narrow ones. */
const mairiePage = (c: Ctx) => `
${pageHead(c, 'Town hall and contacts', 'Who to contact for what, opening hours, and how to reach the services next door.')}
<civic-sidebar-provider class="ms-sidebar-page">
  <civic-sidebar label="${mairiePractical.sidebarLabel}" collapsible="none">
    <civic-sidebar-header>
      <strong>${mairiePractical.headerTitle}</strong>
      <p class="ms-sidebar__contact">${CONTACT.address}<br>Phone ${CONTACT.phone}</p>
    </civic-sidebar-header>
    <civic-sidebar-content>
      <div class="ms-hours__list ms-sidebar__hours">
        ${hours.map(([day, time]) => `<div><span>${day}</span><span>${time}</span></div>`).join('')}
      </div>
      ${mairiePractical.groups
        .map(
          (g) => `<civic-sidebar-group>
        <civic-sidebar-group-label>${g.title}</civic-sidebar-group-label>
        <civic-sidebar-menu>
          ${g.items
            .map(
              (i) =>
                `<civic-sidebar-menu-item><civic-sidebar-menu-button href="${href(c, i.page)}"${i.page === 'mairie' ? ' active' : ''}>${i.label}</civic-sidebar-menu-button></civic-sidebar-menu-item>`,
            )
            .join('')}
        </civic-sidebar-menu>
      </civic-sidebar-group>`,
        )
        .join('')}
    </civic-sidebar-content>
    <civic-sidebar-footer><small>${mairiePractical.footerNote}</small></civic-sidebar-footer>
  </civic-sidebar>
  <div class="ms-wrap ms-stack ms-sidebar-main">
    <p class="ms-sidebar-trigger"><civic-sidebar-trigger label="${mairiePractical.triggerLabel}"></civic-sidebar-trigger></p>
    <section class="ms-section" aria-labelledby="ms-mairie-who">
      <civic-typography kind="h2" id="ms-mairie-who">Who to contact for what</civic-typography>
      <civic-item-group>
        ${contacts
          .map(
            (k) => `<civic-item>
          <civic-item-media><civic-illustration asset="pictogram/contact" size="small"></civic-illustration></civic-item-media>
          <civic-item-content><civic-item-title>${k.for}</civic-item-title><civic-item-description>${k.what} ${k.where}</civic-item-description></civic-item-content>
        </civic-item>`,
          )
          .join('<civic-item-separator></civic-item-separator>')}
      </civic-item-group>
    </section>
    <civic-alert>
      <civic-alert-title>${franceServices.title}</civic-alert-title>
      <civic-alert-description>${franceServices.text} <a href="${href(c, 'contact')}">Ask the town hall</a> where to start.</civic-alert-description>
    </civic-alert>
    <section class="ms-section" aria-labelledby="ms-mairie-mayor">
      <civic-typography kind="h2" id="ms-mairie-mayor">The mayor</civic-typography>
      <civic-card class="ms-card">
        <civic-card-header>
          <civic-card-title>${mayor.name}, ${mayor.role}</civic-card-title>
          <civic-card-description>${mayor.line}</civic-card-description>
        </civic-card-header>
        <civic-card-content><p>${mayor.permanence}</p></civic-card-content>
        <civic-card-footer><civic-button variant="link" href="${href(c, 'contact')}">Write to the town hall</civic-button></civic-card-footer>
      </civic-card>
    </section>
    <aside class="ms-section ms-aside" aria-labelledby="ms-mairie-visit">
      <civic-typography kind="h2" id="ms-mairie-visit">Visit us</civic-typography>
      <h3 class="ms-h3">Other ways to reach us</h3>
      <ul class="ms-contacts">
        <li>${icons.phone}<span><strong>Phone</strong> ${CONTACT.phone}, during opening hours</span></li>
        <li>${icons.mail}<span><strong>Email</strong> ${CONTACT.email}</span></li>
        <li>${icons.pin}<span><strong>Address</strong> Town hall, ${CONTACT.address}</span></li>
      </ul>
      <h3 class="ms-h3">Getting there, and services next door</h3>
      <div class="ms-stack">
        ${nearbyPlaces.map((p) => `<p><strong>${p.name}</strong> (${p.distance}): ${p.items.join(' · ')}</p>`).join('')}
      </div>
    </aside>
  </div>
</civic-sidebar-provider>`;

/** E-services portal: a static sign-in demonstration like the contact form. The form submits
 *  nowhere; the failed state is a second static panel (error summary + fields with error
 *  messages) so both states can be seen at once, as the contact form shows its confirmation. */
const portalPage = (c: Ctx) => `
${pageHead(c, 'E-services portal', portal.lead)}
<div class="ms-wrap ms-split">
  <div class="ms-stack">
    <section class="ms-section" aria-labelledby="ms-portal-signin">
      <civic-typography kind="h2" id="ms-portal-signin">${portal.signin.legend}</civic-typography>
      <civic-alert>
        <civic-alert-title>${portal.demo.title}</civic-alert-title>
        <civic-alert-description>${portal.demo.text}</civic-alert-description>
      </civic-alert>
      <form class="ms-form" action="${href(c, 'portal')}" onsubmit="return false">
        <civic-field-set legend="Sign in">
          <civic-field-group>
            <civic-input id="portal-email" name="email" type="email" label="${portal.signin.email}" autocomplete="username" required></civic-input>
            <civic-input id="portal-password" name="password" type="password" label="${portal.signin.password}" autocomplete="current-password" required></civic-input>
            <civic-checkbox name="remember" label="${portal.signin.remember}"></civic-checkbox>
          </civic-field-group>
        </civic-field-set>
        <civic-button type="submit">${portal.signin.submit}</civic-button>
        <p class="ms-meta">${portal.signin.forgot}</p>
      </form>
    </section>
    <section class="ms-section" aria-labelledby="ms-portal-failed">
      <civic-typography kind="h2" id="ms-portal-failed">${portal.failed.intro}</civic-typography>
      <p class="ms-meta">${portal.failed.note}</p>
      <civic-error-summary heading="${portal.failed.heading}" description="${portal.failed.description}">
        <li><a href="#portal-failed-email">Enter your email address</a></li>
        <li><a href="#portal-failed-password">Enter your password</a></li>
      </civic-error-summary>
      <form class="ms-form" action="${href(c, 'portal')}" onsubmit="return false">
        <civic-field-group>
          <civic-input id="portal-failed-email" name="failed-email" type="email" label="${portal.signin.email}" error-message="${portal.failed.emailError}" required></civic-input>
          <civic-input id="portal-failed-password" name="failed-password" type="password" label="${portal.signin.password}" error-message="${portal.failed.passwordError}" required></civic-input>
        </civic-field-group>
      </form>
    </section>
    <section class="ms-section" aria-labelledby="ms-portal-upload">
      <civic-typography kind="h2" id="ms-portal-upload">${portalExtras.upload.title}</civic-typography>
      <civic-typography kind="p">${portalExtras.upload.intro}</civic-typography>
      <civic-file-upload
        name="supporting-documents"
        label="${portalExtras.upload.label}"
        description="${portalExtras.upload.description}"
        selection="multiple"
        accept="${portalExtras.upload.accept}"
      ></civic-file-upload>
    </section>
    <section class="ms-section" aria-labelledby="ms-portal-loading">
      <civic-typography kind="h2" id="ms-portal-loading">${portalExtras.loading.title}</civic-typography>
      <civic-typography kind="p">${portalExtras.loading.intro}</civic-typography>
      <div class="ms-loading" aria-busy="true">
        ${[1, 2, 3]
          .map(
            (_i) => `<div class="ms-loading__card">
          <civic-skeleton class="ms-loading__media"></civic-skeleton>
          <civic-skeleton class="ms-loading__line"></civic-skeleton>
          <civic-skeleton class="ms-loading__line ms-loading__line--short"></civic-skeleton>
        </div>`,
          )
          .join('')}
        <p class="ms-loading__status"><civic-spinner label="${portalExtras.loading.spinnerLabel}"></civic-spinner><span>${portalExtras.loading.spinnerLabel}…</span></p>
      </div>
      <p class="ms-meta">${portalExtras.loading.note}</p>
    </section>
  </div>
  <aside class="ms-section ms-aside" aria-labelledby="ms-portal-new">
    <civic-typography kind="h2" id="ms-portal-new">${portal.account.title}</civic-typography>
    <civic-illustration asset="spot/first-use" size="small"></civic-illustration>
    <civic-typography kind="p">${portal.account.text}</civic-typography>
    <p><civic-button variant="secondary">${portal.account.button}</civic-button></p>
    <h3 class="ms-h3">${portal.france.title}</h3>
    <civic-typography kind="p">${portal.france.text}</civic-typography>
    <p><civic-button variant="secondary">${portal.france.button}</civic-button></p>
  </aside>
</div>`;

/** Associations directory: eight invented village associations as items, one pictogram each
 *  (L1, never inside a link — the items themselves carry none), a fictional contact point and
 *  the meeting cadence, and the event dates reused from the home page's data. */
const associationsPage = (c: Ctx) => `
${pageHead(c, 'Associations', 'The clubs and committees that run village life, where they meet and how to join.')}
<div class="ms-wrap ms-stack">
  <civic-typography kind="p">${associationsIntro}</civic-typography>
  <section class="ms-section" aria-labelledby="ms-associations-list">
    <civic-typography kind="h2" id="ms-associations-list">The associations</civic-typography>
    <civic-item-group>
      ${associations
        .map(
          (a) => `<civic-item>
        <civic-item-media><civic-illustration asset="pictogram/${a.pictogram}" size="small"></civic-illustration></civic-item-media>
        <civic-item-content><civic-item-title>${a.name}</civic-item-title><civic-item-description>${a.activity}</civic-item-description><span class="ms-meta"><strong>Contact</strong> ${a.contact} · <strong>Meets</strong> ${a.meeting}</span></civic-item-content>
      </civic-item>`,
        )
        .join('<civic-item-separator></civic-item-separator>')}
    </civic-item-group>
  </section>
  <civic-alert>
    <civic-alert-title>${associationsOutro.title}</civic-alert-title>
    <civic-alert-description>${associationsOutro.text}</civic-alert-description>
    <civic-alert-action><civic-button size="small" variant="tertiary" href="${href(c, 'contact')}">${associationsOutro.action}</civic-button></civic-alert-action>
  </civic-alert>
</div>`;

const heritagePage = (c: Ctx) => `
${pageHead(c, 'Heritage and environment', heritage.lead)}
<div class="ms-wrap ms-stack">
  <civic-alert>
    <civic-alert-title>${heritage.demo.title}</civic-alert-title>
    <civic-alert-description>${heritage.demo.text}</civic-alert-description>
  </civic-alert>
  <section class="ms-section" aria-labelledby="ms-heritage-see">
    <civic-typography kind="h2" id="ms-heritage-see">What to see</civic-typography>
    <civic-item-group>
      ${heritage.sites
        .map(
          (s) => `<civic-item>
        <civic-item-media><civic-illustration asset="pictogram/${s.pictogram}" size="small"></civic-illustration></civic-item-media>
        <civic-item-content><civic-item-title>${s.title}</civic-item-title><civic-item-description>${s.text}</civic-item-description>${s.links ? `<span class="ms-meta">${s.links.map((l) => `<a href="${href(c, l.page)}">${l.label}</a>`).join(' · ')}</span>` : ''}</civic-item-content>
      </civic-item>`,
        )
        .join('<civic-item-separator></civic-item-separator>')}
    </civic-item-group>
  </section>
  <section class="ms-section" aria-labelledby="ms-heritage-landscape">
    <civic-typography kind="h2" id="ms-heritage-landscape">${heritage.landscape.title}</civic-typography>
    <civic-typography kind="p">${heritage.landscape.paragraphs[0]}</civic-typography>
    <civic-typography kind="p">${heritageLandscapeSecond(c)}</civic-typography>
  </section>
  <section class="ms-section" aria-labelledby="ms-heritage-woods">
    <civic-typography kind="h2" id="ms-heritage-woods">${heritage.environment.title}</civic-typography>
    <civic-item-group>
      ${heritage.environment.items
        .map(
          (e) => `<civic-item>
        <civic-item-media><civic-illustration asset="pictogram/${e.pictogram}" size="small"></civic-illustration></civic-item-media>
        <civic-item-content><civic-item-title>${e.title}</civic-item-title><civic-item-description>${e.text}</civic-item-description>${e.link ? `<span class="ms-meta"><a href="${e.link.permit ? c.permitHref : ''}">${e.link.label}</a></span>` : ''}</civic-item-content>
      </civic-item>`,
        )
        .join('<civic-item-separator></civic-item-separator>')}
    </civic-item-group>
  </section>
  <civic-alert>
    <civic-alert-title>${heritageOutro.title}</civic-alert-title>
    <civic-alert-description>${heritageOutro.text}</civic-alert-description>
    <civic-alert-action><civic-button size="small" variant="tertiary" href="${href(c, 'contact')}">${heritageOutro.action}</civic-button></civic-alert-action>
  </civic-alert>
</div>`;

const contact = (c: Ctx) => `
${pageHead(c, 'Contact the town hall', 'Write to us, call during opening hours, or come to the counter. We reply to messages within five working days.')}
<div class="ms-wrap ms-split">
  <section class="ms-section" aria-labelledby="ms-contact-form">
    <civic-typography kind="h2" id="ms-contact-form">Send a message</civic-typography>
    <civic-alert>
      <civic-alert-title>Demonstration form</civic-alert-title>
      <civic-alert-description>This form is part of a fictional site. It does not send or store anything. <a href="${href(c, 'confirmation')}">See the confirmation page</a> a real form would lead to.</civic-alert-description>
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
            <option value="">${contactTopics.placeholder}</option>
            ${contactTopics.options.map((t) => `<option value="${t.value}">${t.label}</option>`).join('')}
          </civic-native-select>
          <civic-textarea name="message" label="Message" description="Say where and when, if it is about a place." required></civic-textarea>
          <civic-checkbox name="copy" label="Send me a copy of this message"></civic-checkbox>
        </civic-field-group>
      </civic-field-set>
      <civic-button type="submit">Send message</civic-button>
      <civic-dialog>
        <civic-dialog-trigger><civic-button variant="secondary">${confirmationCopy.dialogTrigger}</civic-button></civic-dialog-trigger>
        <civic-dialog-content>
          <civic-dialog-header>
            <civic-dialog-title>${confirmationCopy.title}</civic-dialog-title>
            <civic-dialog-description>${confirmationCopy.dialogDescription}</civic-dialog-description>
          </civic-dialog-header>
          <p class="ms-confirm__ref">${confirmationCopy.referenceLabel}<strong>${confirmationCopy.reference}</strong></p>
          <civic-typography kind="p">${confirmationCopy.copySent}</civic-typography>
          <civic-dialog-footer>
            <civic-dialog-close><civic-button variant="secondary">${confirmationCopy.dialogClose}</civic-button></civic-dialog-close>
          </civic-dialog-footer>
        </civic-dialog-content>
      </civic-dialog>
    </form>
  </section>
  <aside class="ms-section ms-aside" aria-labelledby="ms-contact-visit">
    <civic-typography kind="h2" id="ms-contact-visit">Other ways to reach us</civic-typography>
    <ul class="ms-contacts">
      <li>${icons.phone}<span><strong>Phone</strong> ${CONTACT.phone}, during opening hours</span></li>
      <li>${icons.mail}<span><strong>Email</strong> ${CONTACT.email}</span></li>
      <li>${icons.pin}<span><strong>Address</strong> Town hall, ${CONTACT.address}</span></li>
    </ul>
    <h3 class="ms-h3">Nearby services</h3>
    <div class="ms-stack">
      ${nearbyPlaces.map((p) => `<p><strong>${p.name}</strong> (${p.distance}): ${p.items.join(' · ')}</p>`).join('')}
    </div>
    ${hoursCard('Opening hours')}
  </aside>
</div>
<section class="ms-wrap ms-section" aria-labelledby="ms-contact-faq">
  <civic-typography kind="h2" id="ms-contact-faq">Before you write</civic-typography>
  <div class="ms-faq">
    ${contactFaq
      .map(
        (f) => `<civic-collapsible>
      <civic-collapsible-trigger class="ms-faq__question">${chevron}${f.question}</civic-collapsible-trigger>
      <civic-collapsible-content><div class="ms-faq__answer">${f.answer}</div></civic-collapsible-content>
    </civic-collapsible>`,
      )
      .join('')}
  </div>
</section>`;

const accessibility = (c: Ctx) => `
${pageHead(c, 'Accessibility statement', accessibilityStatement.lead)}
<div class="ms-wrap"><div class="ms-measure ms-stack">
  <civic-alert>
    <civic-alert-title>${accessibilityStatement.demo.title}</civic-alert-title>
    <civic-alert-description>${accessibilityStatement.demo.text}</civic-alert-description>
  </civic-alert>
  <civic-summary-list label="${accessibilityStatement.summaryLabel}">
    <civic-summary-list-row question="Standard"><span slot="answer">${accessibilityStatement.standard}</span></civic-summary-list-row>
    <civic-summary-list-row question="Scope"><span slot="answer">${accessibilityStatement.scope}</span></civic-summary-list-row>
    <civic-summary-list-row question="Last reviewed"><span slot="answer">${accessibilityStatement.lastReviewed}</span></civic-summary-list-row>
    <civic-summary-list-row question="Feedback"><span slot="answer">${accessibilityStatement.feedback}</span><civic-button slot="action" variant="link" href="${href(c, 'contact')}" aria-label="Contact the town hall about accessibility">${accessibilityStatement.contactLabel}</civic-button></civic-summary-list-row>
  </civic-summary-list>
  <civic-typography kind="h2">${accessibilityStatement.worksWell.title}</civic-typography>
  <ul class="ms-list">
    ${accessibilityStatement.worksWell.items.map((li) => `<li>${li}</li>`).join('')}
  </ul>
  <civic-typography kind="h2">${accessibilityStatement.limitations.title}</civic-typography>
  <ul class="ms-list">
    ${accessibilityStatement.limitations.items.map((li) => `<li>${li}</li>`).join('')}
  </ul>
  <civic-typography kind="h2">${accessibilityPreferences.title}</civic-typography>
  <civic-typography kind="p">${accessibilityPreferences.intro}</civic-typography>
  <civic-field-set legend="Reading preferences (demonstration)">
    <civic-field-group>
      ${accessibilityPreferences.items
        .map(
          (i) => `<civic-switch name="${i.label.toLowerCase().replace(/[^a-z]+/g, '-')}" label="${i.label}" description="${i.description}"></civic-switch>`,
        )
        .join('')}
    </civic-field-group>
  </civic-field-set>
  <civic-typography kind="h2">${accessibilityStatement.reportProblem.title}</civic-typography>
  <civic-typography kind="p">${accessibilityStatement.reportProblem.text}</civic-typography>
  <p><civic-button variant="secondary" href="${href(c, 'contact')}">${accessibilityStatement.reportProblem.button}</civic-button></p>
</div></div>`;

const search = (c: Ctx) => `
${pageHead(c, 'Search results', 'Search every page of the town hall website.')}
<div class="ms-wrap"><div class="ms-measure ms-stack">
  <form class="ms-search ms-search--page" role="search" aria-label="Site" action="${href(c, 'search')}" method="get">
    <civic-input class="ms-search__input" type="search" name="q" label="Search the site" value="${searchNoResults.defaultQuery}"></civic-input>
    <civic-button class="ms-search__button" ${c.base === '#' ? 'href="#search"' : 'type="submit"'}>Search</civic-button>
  </form>
  <p class="ms-meta">Demonstration: this search does not index the site, so it always shows the empty state.</p>
  ${noResults(c)}
</div></div>`;

const confirmation = (c: Ctx) => `
<div class="ms-wrap"><div class="ms-measure ms-stack">
  ${success(c, 1)}
</div></div>`;

const notFoundPage = (c: Ctx) => `
<div class="ms-wrap"><div class="ms-measure ms-stack">
  ${notFound(c, 1)}
</div></div>`;

const serverErrorPage = (c: Ctx) => `
<div class="ms-wrap"><div class="ms-measure ms-stack">
  ${serverError(c, 1)}
</div></div>`;

const RENDER: { [id in ShowcasePage]?: (c: Ctx) => string } = {
  home,
  services,
  news: newsPage,
  'news-2': newsPage2,
  council,
  documents: documentsPage,
  civil: civilPage,
  waste: wastePage,
  mairie: mairiePage,
  portal: portalPage,
  associations: associationsPage,
  heritage: heritagePage,
  contact,
  accessibility,
  search,
  confirmation,
  'not-found': notFoundPage,
  'server-error': serverErrorPage,
};

// The article pages, one per news item, in the order of the news list. After this, RENDER covers every page.
ARTICLE_IDS.forEach((id, index) => {
  RENDER[id] = (c: Ctx) => article(c, index);
});
const render = (page: ShowcasePage) => {
  const fn = RENDER[page];
  if (!fn) throw new Error(`No renderer for showcase page ${page}`);
  return fn;
};

/** Every page in site order, with the title the docs site uses for <title>. */
export function showcasePageList() {
  return PAGES.map(({ id, title }) => ({ id, title }));
}

/** One complete page: demo notice, header, main, footer. */
const context = (page: ShowcasePage, options: ShowcaseOptions): Ctx => ({
  base: options.base ?? '#',
  permitHref: options.permitHref ?? '#permit',
  docsHref: options.docsHref,
  assetBase: options.assetBase ?? '',
  current: page,
});

// ---------------------------------------------------------------------------
// On-page anchors into tab panels (progressive enhancement)
// ---------------------------------------------------------------------------

/**
 * "Browse by topic" links such as #roads name a heading inside a civic-tabs-content panel that is
 * hidden unless its tab is selected, so the plain anchor would scroll nowhere and could move focus
 * into hidden content. On click, activate the matching tab through the contract's public API — the
 * documented `value` attribute on civic-tabs, which the component re-resolves like any selection —
 * then let the browser scroll to the heading and give it focus (tabindex="-1", programmatic only).
 * Without JavaScript the default tab's link still works natively. Keep in sync with the inline copy
 * below (ms-tab-anchors-script).
 */
function installMsTabAnchors(doc: Document): void {
  if (doc.documentElement.hasAttribute('data-ms-tab-anchors')) return;
  doc.documentElement.setAttribute('data-ms-tab-anchors', '');
  doc.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (!link || !link.closest('.ms-site')) return;
    const heading = doc.getElementById(decodeURIComponent(link.hash.slice(1)));
    const panel = heading?.closest('civic-tabs-content');
    const tabs = panel?.closest('civic-tabs');
    const value = panel?.getAttribute('value');
    if (!heading || !panel || !tabs || !value) return;
    if (tabs.getAttribute('value') !== value) {
      // Contract activation API: civic-tabs' documented `value` attribute selects the tab (and the
      // component re-resolves the tab, the panel and the roving focus).
      event.preventDefault();
      tabs.setAttribute('value', value);
    }
    // Wait for the panel to render, then move focus to the heading and let it scroll into view.
    heading.setAttribute('tabindex', '-1');
    requestAnimationFrame(() => {
      heading.scrollIntoView();
      heading.focus({ preventScroll: true });
    });
  });
}

/** Inline copy of installMsTabAnchors for the docs site: pages are published as full HTML documents
 * (SB-0132), where the script runs natively. Storybook sets story HTML through innerHTML, which
 * does not execute scripts, so it installs the same handler from the module below instead. */
const MS_TAB_ANCHORS_SCRIPT = `<script>
(function () {
  if (document.documentElement.hasAttribute('data-ms-tab-anchors')) return;
  document.documentElement.setAttribute('data-ms-tab-anchors', '');
  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link || !link.closest('.ms-site')) return;
    var heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    var panel = heading && heading.closest('civic-tabs-content');
    var tabs = panel && panel.closest('civic-tabs');
    var value = panel && panel.getAttribute('value');
    if (!heading || !panel || !tabs || !value) return;
    if (tabs.getAttribute('value') !== value) {
      event.preventDefault();
      tabs.setAttribute('value', value);
    }
    heading.setAttribute('tabindex', '-1');
    requestAnimationFrame(function () {
      heading.scrollIntoView();
      heading.focus({ preventScroll: true });
    });
  });
})();
</script>`;

export function renderShowcasePage(page: ShowcasePage, options: ShowcaseOptions = {}) {
  const c = context(page, options);
  return `<div class="ms-site">${header(c)}<main id="main" class="ms-main" tabindex="-1">${render(page)(c)}</main>${footer(c)}</div>${MS_TAB_ANCHORS_SCRIPT}`;
}

// The module runs in the browser for Storybook (installing the delegated handler once); in the docs
// build it runs in Node, where each published page carries the inline script instead.
if (typeof document !== 'undefined') installMsTabAnchors(document);

/**
 * One service-pattern piece without the site shell, for a documentation page: headings start at
 * `level` and the success panel does not play its arrival. Wrap it in an element with class ms-site.
 */
export function renderShowcaseFragment(fragment: ShowcaseFragment, options: ShowcaseOptions & { level?: Level } = {}) {
  const c = context('home', options);
  const level = options.level ?? 3;
  switch (fragment) {
    case 'news-cards':
      return newsCards(c, level);
    case 'directory':
      return directory(c);
    case 'no-results':
      return noResults(c);
    case 'success':
      return success(c, level, false);
    case 'not-found':
      return notFound(c, level);
    case 'server-error':
      return serverError(c, level);
  }
}

const meta: Meta = {
  title: 'Patterns/Municipal Site',
  excludeStories: ['renderShowcasePage', 'renderShowcaseFragment', 'showcasePageList'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: { inline: false, iframeHeight: 900 },
      description: {
        component:
          'A complete fictional municipal website for the Saint-Oradoux demonstration brand: home with a seasonal weather-alert banner, services, news, an article, council, official notices and documents, the civil registry, waste and recycling, town hall contacts, a static e-services portal (sign-in demonstration with a FranceConnect-style aside and a failed-sign-in state), an associations directory, a heritage and environment page (the parish church, the Chemin du Chanvre footpath, the dry-stone landscape and the communal woods), contact and an accessibility statement, under one header and footer. Composed from existing Civic DS components and semantic tokens only. The same markup is published on the docs site at /showcase/ (SB-0132).',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Home: Story = { render: () => renderShowcasePage('home') };
export const Services: Story = { render: () => renderShowcasePage('services') };
export const News: Story = { render: () => renderShowcasePage('news') };
export const News2: Story = { name: 'News (page 2)', render: () => renderShowcasePage('news-2') };
export const NewsArticle: Story = { render: () => renderShowcasePage('news-article') };
export const NewsArticle2: Story = { render: () => renderShowcasePage('news-article-2') };
export const NewsArticle3: Story = { render: () => renderShowcasePage('news-article-3') };
export const NewsArticle4: Story = { render: () => renderShowcasePage('news-article-4') };
export const NewsArticle5: Story = { render: () => renderShowcasePage('news-article-5') };
export const NewsArticle6: Story = { render: () => renderShowcasePage('news-article-6') };
export const NewsArticle7: Story = { render: () => renderShowcasePage('news-article-7') };
export const NewsArticle8: Story = { render: () => renderShowcasePage('news-article-8') };
export const NewsArticle9: Story = { render: () => renderShowcasePage('news-article-9') };
export const NewsArticle10: Story = { render: () => renderShowcasePage('news-article-10') };
export const Council: Story = { render: () => renderShowcasePage('council') };
export const Documents: Story = { name: 'Official notices and documents', render: () => renderShowcasePage('documents') };
export const Civil: Story = { name: 'Civil registry (état civil)', render: () => renderShowcasePage('civil') };
export const Waste: Story = { name: 'Waste and recycling', render: () => renderShowcasePage('waste') };
export const Mairie: Story = { name: 'Town hall and contacts', render: () => renderShowcasePage('mairie') };
export const Portal: Story = { name: 'E-services portal (sign in)', render: () => renderShowcasePage('portal') };
export const Associations: Story = { render: () => renderShowcasePage('associations') };
export const Heritage: Story = { name: 'Heritage and environment', render: () => renderShowcasePage('heritage') };
export const Contact: Story = { render: () => renderShowcasePage('contact') };
export const Accessibility: Story = { render: () => renderShowcasePage('accessibility') };
export const Search: Story = { name: 'Search (no results)', render: () => renderShowcasePage('search') };
export const Confirmation: Story = { render: () => renderShowcasePage('confirmation') };
export const NotFound: Story = { name: 'Not found (404)', render: () => renderShowcasePage('not-found') };
export const ServerError: Story = { name: 'Server error (500)', render: () => renderShowcasePage('server-error') };
export const HomeDark: Story = {
  name: 'Home (dark)',
  render: () => renderShowcasePage('home'),
  globals: { theme: 'dark' },
};
// Dark variants of the remaining pages, matching the light exports above one for one.
export const ServicesDark: Story = { name: 'Services (dark)', render: () => renderShowcasePage('services'), globals: { theme: 'dark' } };
export const NewsDark: Story = { name: 'News (dark)', render: () => renderShowcasePage('news'), globals: { theme: 'dark' } };
export const News2Dark: Story = { name: 'News (page 2) (dark)', render: () => renderShowcasePage('news-2'), globals: { theme: 'dark' } };
export const NewsArticleDark: Story = { name: 'News article (dark)', render: () => renderShowcasePage('news-article'), globals: { theme: 'dark' } };
export const NewsArticle2Dark: Story = { name: 'News article 2 (dark)', render: () => renderShowcasePage('news-article-2'), globals: { theme: 'dark' } };
export const NewsArticle3Dark: Story = { name: 'News article 3 (dark)', render: () => renderShowcasePage('news-article-3'), globals: { theme: 'dark' } };
export const NewsArticle4Dark: Story = { name: 'News article 4 (dark)', render: () => renderShowcasePage('news-article-4'), globals: { theme: 'dark' } };
export const NewsArticle5Dark: Story = { name: 'News article 5 (dark)', render: () => renderShowcasePage('news-article-5'), globals: { theme: 'dark' } };
export const NewsArticle6Dark: Story = { name: 'News article 6 (dark)', render: () => renderShowcasePage('news-article-6'), globals: { theme: 'dark' } };
export const NewsArticle7Dark: Story = { name: 'News article 7 (dark)', render: () => renderShowcasePage('news-article-7'), globals: { theme: 'dark' } };
export const NewsArticle8Dark: Story = { name: 'News article 8 (dark)', render: () => renderShowcasePage('news-article-8'), globals: { theme: 'dark' } };
export const NewsArticle9Dark: Story = { name: 'News article 9 (dark)', render: () => renderShowcasePage('news-article-9'), globals: { theme: 'dark' } };
export const NewsArticle10Dark: Story = { name: 'News article 10 (dark)', render: () => renderShowcasePage('news-article-10'), globals: { theme: 'dark' } };
export const CouncilDark: Story = { name: 'Council and meetings (dark)', render: () => renderShowcasePage('council'), globals: { theme: 'dark' } };
export const DocumentsDark: Story = { name: 'Official notices and documents (dark)', render: () => renderShowcasePage('documents'), globals: { theme: 'dark' } };
export const CivilDark: Story = { name: 'Civil registry (état civil) (dark)', render: () => renderShowcasePage('civil'), globals: { theme: 'dark' } };
export const WasteDark: Story = { name: 'Waste and recycling (dark)', render: () => renderShowcasePage('waste'), globals: { theme: 'dark' } };
export const MairieDark: Story = { name: 'Town hall and contacts (dark)', render: () => renderShowcasePage('mairie'), globals: { theme: 'dark' } };
export const PortalDark: Story = { name: 'E-services portal (sign in) (dark)', render: () => renderShowcasePage('portal'), globals: { theme: 'dark' } };
export const AssociationsDark: Story = { name: 'Associations (dark)', render: () => renderShowcasePage('associations'), globals: { theme: 'dark' } };
export const HeritageDark: Story = { name: 'Heritage and environment (dark)', render: () => renderShowcasePage('heritage'), globals: { theme: 'dark' } };
export const ContactDark: Story = { name: 'Contact (dark)', render: () => renderShowcasePage('contact'), globals: { theme: 'dark' } };
export const AccessibilityDark: Story = { name: 'Accessibility statement (dark)', render: () => renderShowcasePage('accessibility'), globals: { theme: 'dark' } };
export const SearchDark: Story = { name: 'Search (no results) (dark)', render: () => renderShowcasePage('search'), globals: { theme: 'dark' } };
export const ConfirmationDark: Story = { name: 'Message sent (dark)', render: () => renderShowcasePage('confirmation'), globals: { theme: 'dark' } };
export const NotFoundDark: Story = { name: 'Not found (404) (dark)', render: () => renderShowcasePage('not-found'), globals: { theme: 'dark' } };
export const ServerErrorDark: Story = { name: 'Server error (500) (dark)', render: () => renderShowcasePage('server-error'), globals: { theme: 'dark' } };
