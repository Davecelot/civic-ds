const root = document.documentElement;
const THEME_KEY = 'civic-docs-theme';
const prefersDark = matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => root.dataset.theme ?? (prefersDark.matches ? 'dark' : 'light');

const themeToggle = document.getElementById('docs-theme');
if (themeToggle) {
  customElements.whenDefined('civic-toggle').then(() => {
    themeToggle.selected = currentTheme() === 'dark';
  });
  // With no stored choice, follow the system setting when it changes.
  prefersDark.addEventListener('change', () => {
    if (!root.dataset.theme) themeToggle.selected = prefersDark.matches;
  });
  themeToggle.addEventListener('change', (event) => {
    const theme = event.detail.selected ? 'dark' : 'light';
    root.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this page only.
    }
  });
}

const search = document.getElementById('docs-search');
const openSearch = () => {
  if (!search) return;
  search.open = true;
  requestAnimationFrame(() => search.querySelector('civic-command-input')?.focus());
};
// Delegated, so search buttons inside swapped-in page content (the 404 page) work too.
// The showcase is a separate site: entries marked data-new-tab open it in a new tab. Plain links use target="_blank";
// the sidebar menu button renders its own link, so its plain clicks are routed here. Modified clicks keep the browser default.
document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const host = event.composedPath().find((node) => node instanceof Element && node.hasAttribute('data-new-tab'));
  const href = host?.getAttribute('href');
  if (!href) return;
  event.preventDefault();
  window.open(href, '_blank', 'noopener');
});

document.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('[data-open-search]')) openSearch();
});

const typing = (target) => {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return target.isContentEditable || ['input', 'textarea', 'select'].includes(tag) || tag.startsWith('civic-input') || tag.startsWith('civic-command');
};
addEventListener('keydown', (event) => {
  const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
  const slash = event.key === '/' && !typing(event.target);
  if (shortcut || slash) {
    event.preventDefault();
    openSearch();
  }
});

search?.addEventListener('civic-select', (event) => {
  const href = event.detail?.value;
  if (typeof href !== 'string' || !href.startsWith('/')) return;
  if (href.startsWith('/showcase/')) window.open(href, '_blank', 'noopener');
  else location.assign(href);
});

// Every page is a full document load, which would reset the sidebar to the top. Carry its scroll
// position across navigations, and fall back to revealing the current page when there is none.
const NAV_SCROLL_KEY = 'civic-docs-nav-scroll';
const navScroller = document.querySelector('civic-sidebar-content');
if (navScroller) {
  const save = () => {
    try {
      sessionStorage.setItem(NAV_SCROLL_KEY, String(navScroller.scrollTop));
    } catch {
      // Storage can be unavailable; the sidebar then simply starts at the top.
    }
  };
  let saved = null;
  try {
    saved = sessionStorage.getItem(NAV_SCROLL_KEY);
  } catch {
    // Ignore: see above.
  }
  const restore = () => {
    if (saved !== null) navScroller.scrollTop = Number(saved);
    else navScroller.querySelector('[active]')?.scrollIntoView({ block: 'nearest' });
  };
  // The sidebar upgrades and lays out after this module runs, so wait for it before scrolling.
  customElements.whenDefined('civic-sidebar-content').then(() => {
    restore();
    requestAnimationFrame(restore);
  });
  document.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('civic-sidebar')) save();
  });
  addEventListener('pagehide', save);
}

// In-place feedback (SB-0137): no motion, the text changes where the person is looking.
const announcer = document.getElementById('docs-announcer');
const errorAnnouncer = document.getElementById('docs-error-announcer');
let pendingTimer = 0;
let announcerTimer = 0;
const clearAnnouncer = () => {
  clearTimeout(pendingTimer);
  clearTimeout(announcerTimer);
  if (announcer) announcer.textContent = '';
  if (errorAnnouncer) errorAnnouncer.textContent = '';
};
const announce = (message, urgent = false) => {
  // Success stays on one polite channel; errors get their own assertive channel so a
  // failed copy cannot be superseded before it is read.
  const target = urgent ? errorAnnouncer : announcer;
  if (!target) return;
  clearAnnouncer();
  // A fresh text node after a tick, so the same message is read again on a second copy.
  pendingTimer = setTimeout(() => {
    target.textContent = message;
  }, 50);
  // Don't leave a stale message in the page: clear it shortly after it was read.
  announcerTimer = setTimeout(clearAnnouncer, 4000);
};

const COPY_RESET_MS = 2000;
const copyButton = (context = '') => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'docs-copy';
  button.dataset.copy = '';
  // The result is spoken by the live region only: the "Copied" span is hidden from AT, so the
  // button's accessible name stays "Copy …" and the outcome is never announced twice.
  // A visually hidden suffix keeps the visible "Copy" first (2.5.3) while naming the context.
  const idle = document.createElement('span');
  idle.className = 'docs-copy__idle';
  idle.textContent = 'Copy';
  const done = document.createElement('span');
  done.className = 'docs-copy__done';
  done.setAttribute('aria-hidden', 'true');
  done.textContent = 'Copied';
  const suffix = document.createElement('span');
  suffix.className = 'visually-hidden';
  // Build the name in text so heading text can never inject HTML.
  suffix.textContent = context ? ` code: ${context}` : ' code';
  button.append(idle, done, suffix);
  return button;
};

// The nearest heading above the code block, so each Copy button is named for its section.
const nearestHeading = (el) => {
  for (let node = el; node && node.parentElement; node = node.parentElement) {
    let sibling = node.previousElementSibling;
    while (sibling) {
      if (/^H[1-6]$/.test(sibling.tagName)) return sibling.textContent.trim().replace(/\s+/g, ' ');
      const inner = sibling.querySelector?.('h1, h2, h3, h4, h5, h6');
      if (inner) return inner.textContent.trim().replace(/\s+/g, ' ');
      sibling = sibling.previousElementSibling;
    }
  }
  return '';
};

const copyText = async (text, trigger) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API refused (insecure context or permission): fall back to a hidden selection.
    // Selecting the textarea moves focus into it; remember where to send it back afterwards.
    const prev = document.activeElement;
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.className = 'visually-hidden';
    document.body.append(area);
    area.select();
    let ok;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    area.remove();
    if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    else prev?.focus?.({ preventScroll: true });
    return ok;
  }
};

document.addEventListener('click', async (event) => {
  const button = event.target instanceof Element ? event.target.closest('[data-copy]') : null;
  if (!button) return;
  const text = button.dataset.copy || button.closest('.docs-code')?.querySelector('pre')?.innerText || '';
  if (!(await copyText(text.trimEnd(), button))) {
    announce('Copy failed. Select the code and copy it with your keyboard.', true);
    return;
  }
  button.dataset.state = 'copied';
  announce('Copied to the clipboard');
  clearTimeout(Number(button.dataset.timer));
  button.dataset.timer = String(
    setTimeout(() => {
      delete button.dataset.state;
    }, COPY_RESET_MS),
  );
});

// Motion page demos: one-way run and reset. Every press restarts the dots from the start, the
// run ends on its own, and the button always reads "Play" — no toggle state to expose (4.1.2).
document.addEventListener('click', (event) => {
  const play = event.target instanceof Element ? event.target.closest('[data-motion-play]') : null;
  const demo = play?.closest('[data-motion-demo]');
  if (!demo) return;
  demo.removeAttribute('data-playing');
  void demo.offsetWidth; // Force a reflow so a press mid-run restarts the transition.
  demo.setAttribute('data-playing', '');
  const longest = Math.max(0, ...Array.from(demo.querySelectorAll('.mo-run'), (run) => parseFloat(getComputedStyle(run).transitionDuration) || 0));
  clearTimeout(Number(demo.dataset.resetTimer));
  // The layout's reduced-motion override sets transition: none, so no transitionend fires; reset on a timer instead.
  demo.dataset.resetTimer = String(setTimeout(() => demo.removeAttribute('data-playing'), longest * 1000 + 150));
});

const FEEDBACK_KEY = 'civic-docs-feedback:';
const showThanks = (widget, { focus }) => {
  const thanks = widget.querySelector('.docs-feedback__thanks');
  widget.toggleAttribute('data-answered', true);
  thanks?.removeAttribute('hidden');
  // The buttons disappear, so focus moves to the message that replaced them and it is read out.
  if (focus) thanks?.focus();
};

document.addEventListener('click', (event) => {
  const answer = event.target instanceof Element ? event.target.closest('[data-feedback-answer]') : null;
  const widget = answer?.closest('[data-feedback]');
  if (!answer || !widget) return;
  try {
    localStorage.setItem(FEEDBACK_KEY + location.pathname, answer.dataset.feedbackAnswer);
  } catch {
    // Storage can be unavailable; the thank-you still shows for this visit.
  }
  showThanks(widget, { focus: true });
});

/** Add copy buttons to code blocks and restore an earlier page-feedback answer. */
function enhance(scope) {
  if (!scope) return;
  for (const pre of scope.querySelectorAll('pre')) {
    if (pre.parentElement?.classList.contains('docs-code')) continue;
    const wrap = document.createElement('div');
    wrap.className = 'docs-code';
    const context = nearestHeading(pre); // Read before the replace detaches the pre.
    pre.replaceWith(wrap);
    wrap.append(pre, copyButton(context));
  }
  const widget = scope.querySelector('[data-feedback]');
  let stored = null;
  try {
    stored = localStorage.getItem(FEEDBACK_KEY + location.pathname);
  } catch {
    // Ignore: see above.
  }
  if (widget && stored) showThanks(widget, { focus: false });
}
enhance(document.getElementById('main'));

// Soft navigation: fetch the next docs page and swap only what differs (main content, topbar section,
// the sidebar's current item), so the sidebar, theme and search stay put and nothing flashes. Anything
// that is not a regular docs page (the showcase shell, downloads, other origins) loads normally.
const mainEl = () => document.getElementById('main');
const sectionEl = document.querySelector('.docs-topbar__section');
const sidebarProvider = document.querySelector('civic-sidebar-provider');
const pageCache = new Map();
let navToken = 0;
let shownPath = location.pathname;

const fetchPage = (url) => {
  const key = url.pathname + url.search;
  if (!pageCache.has(key)) {
    pageCache.set(
      key,
      fetch(url.pathname + url.search, { headers: { accept: 'text/html' } }).then(async (response) => {
        const type = response.headers.get('content-type') ?? '';
        if (!response.ok || !type.includes('text/html')) throw new Error('not a docs page');
        const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!doc.querySelector('civic-sidebar-provider') || !doc.getElementById('main')) throw new Error('not a docs page');
        return doc;
      }),
    );
    pageCache.get(key).catch(() => pageCache.delete(key));
  }
  return pageCache.get(key);
};

const applyPage = (doc, url, { scroll, push }) => {
  const next = doc.getElementById('main');
  const current = mainEl();
  const swap = () => {
    current.className = next.className;
    current.replaceChildren(...document.importNode(next, true).childNodes);
    document.title = doc.title;
    document.querySelector('meta[name=description]')?.setAttribute('content', doc.querySelector('meta[name=description]')?.content ?? '');
    if (sectionEl) sectionEl.textContent = doc.querySelector('.docs-topbar__section')?.textContent ?? '';
    const activeHref = doc.querySelector('civic-sidebar-menu-button[active]')?.getAttribute('href');
    for (const button of document.querySelectorAll('civic-sidebar-menu-button')) {
      button.toggleAttribute('active', button.getAttribute('href') === activeHref);
    }
    shownPath = url.pathname;
    clearAnnouncer(); // No stale "Copied to the clipboard" on the next page.
    if (push) history.pushState({}, '', url);
    if (sidebarProvider?.narrow) sidebarProvider.drawerOpen = false;
    if (url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)))) {
      document.getElementById(decodeURIComponent(url.hash.slice(1))).scrollIntoView();
    } else {
      scrollTo(0, scroll);
    }
    enhance(current);
    current.focus({ preventScroll: true });
  };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // A same-frame swap: the old page stays painted until the new content is ready.
    document.startViewTransition(swap);
  } else {
    swap();
  }
};

const go = async (url, options) => {
  const token = ++navToken;
  try {
    const doc = await fetchPage(url);
    if (token !== navToken) return;
    applyPage(doc, url, options);
  } catch {
    if (token === navToken) location.assign(url);
  }
};

if (mainEl() && sectionEl && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
  const linkOf = (event) => {
    for (const node of event.composedPath()) {
      if (node instanceof Element && node.matches('a[href], civic-sidebar-menu-button[href]')) return node;
      if (node === document.body) break;
    }
    return null;
  };
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = linkOf(event);
    if (!link || link.hasAttribute('download') || (link.getAttribute('target') ?? '_self') !== '_self') return;
    const url = new URL(link.getAttribute('href'), location.href);
    if (url.origin !== location.origin || /\.\w+$/.test(url.pathname)) return;
    if (url.pathname === location.pathname && url.search === location.search) return; // plain in-page anchors
    event.preventDefault();
    history.replaceState({ scroll: scrollY }, '');
    void go(url, { scroll: 0, push: true });
  });
  addEventListener('popstate', (event) => {
    if (location.pathname === shownPath) return; // hash-only change
    void go(new URL(location.href), { scroll: event.state?.scroll ?? 0, push: false });
  });
  // Warm the cache on intent so the swap is instant.
  document.addEventListener('pointerover', (event) => {
    const link = linkOf(event);
    const href = link?.getAttribute('href');
    if (!href?.startsWith('/') || /\.\w+$/.test(href)) return;
    const url = new URL(href, location.href);
    if (url.pathname !== location.pathname) fetchPage(url).catch(() => {});
  });
}
