import type { Locator, Page } from '@playwright/test';

export const stateLayerOpacity = (root: Locator) =>
  root.evaluate((el) => Number(getComputedStyle(el, '::before').opacity));

export const pseudo = (el: Locator, which: '::before' | '::after', prop: string) =>
  el.evaluate((node, [w, p]) => getComputedStyle(node, w).getPropertyValue(p), [which, prop] as const);

// The computed color of a CSS system color keyword (Highlight, CanvasText, ...) under the page's current media emulation.
export const systemColor = (page: Page, keyword: string) =>
  page.evaluate((k) => {
    const probe = document.createElement('i');
    probe.style.color = k;
    document.body.append(probe);
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  }, keyword);

// The transition that applies to one property of an element (or its pseudo-element), read from the computed lists:
// duration in seconds and the timing function. A property that is not transitioned reports 0 and null.
export const transitionFor = (el: Locator, property: string, which: '' | '::before' | '::after' = '') =>
  el.evaluate(
    (node, [p, w]) => {
      const s = getComputedStyle(node, w || null);
      const split = (v: string) => v.split(/,(?![^(]*\))/).map((x) => x.trim());
      const props = split(s.transitionProperty);
      const durations = split(s.transitionDuration);
      const easings = split(s.transitionTimingFunction);
      let i = props.indexOf(p);
      if (i < 0) i = props.indexOf('all');
      if (i < 0) return { duration: 0, easing: null as string | null };
      const d = durations[i % durations.length] ?? '0s';
      return { duration: parseFloat(d) * (d.endsWith('ms') ? 0.001 : 1), easing: easings[i % easings.length] ?? null };
    },
    [property, which] as const,
  );
