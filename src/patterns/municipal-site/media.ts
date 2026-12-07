/**
 * Brand photos for the Saint-Oradoux demonstration (SB-0137 imagery rules). Files live in
 * brand/imagery/ as AVIF and WebP; the ledger with licences and alt texts is
 * evidence/brand/imagery/SOURCES.md. All four are CC0: the credit is a courtesy, kept visible.
 *
 * Plain strings, no lit, so the docs site can import this module in Node (SB-0132).
 */

export type PhotoId = 'village-street' | 'moorland' | 'dry-stone-wall' | 'hands-mason';

export type Photo = {
  /** File stem in brand/imagery/. */
  id: PhotoId;
  /** Crop: 16:9 for heroes and wide cards, 4:3 for cards and editorial. */
  ratio: '16x9' | '4x3';
  /** Shipped widths in pixels. 4:3 files ship at 800 only. */
  widths: number[];
  /** Alt text for when the photo carries content; decorative uses pass alt: ''. */
  alt: string;
  author: string;
  /** Courtesy credit line for the colophon. */
  credit: string;
};

export const PHOTOS: Record<PhotoId, Photo> = {
  'village-street': {
    id: 'village-street',
    ratio: '16x9',
    widths: [800, 1600],
    alt: 'A narrow lane between old rubble-stone houses with slate roofs and red shutters, seen through an open iron gate in a low stone wall.',
    author: 'Renhour48',
    credit: 'Photo: Renhour48, CC0, via Wikimedia Commons',
  },
  moorland: {
    id: 'moorland',
    ratio: '16x9',
    widths: [800, 1600],
    alt: 'Open upland pasture under a wide blue sky, with heather in the foreground and a low line of trees on the horizon.',
    author: "L'Agent 007",
    credit: "Photo: L'Agent 007, CC0, via Wikimedia Commons",
  },
  'dry-stone-wall': {
    id: 'dry-stone-wall',
    ratio: '4x3',
    widths: [800],
    alt: 'A low dry-stone wall of rough grey granite blocks along a grassy path, half covered by shrubs.',
    author: 'Alan Mattingly',
    credit: 'Photo: Alan Mattingly, CC0, via Wikimedia Commons',
  },
  'hands-mason': {
    id: 'hands-mason',
    ratio: '4x3',
    widths: [800],
    alt: "A stonemason's hands holding a hammer and chisel against a pale stone block on a wooden workbench, with brushes beside it.",
    author: 'IanVG',
    credit: 'Photo: IanVG, CC0, via Wikimedia Commons',
  },
};

export type PictureOptions = {
  /** Where brand/ is served: '' in Storybook (staticDirs serves brand/ at the root), '/brand/' on the docs site. */
  base?: string;
  /** Overrides the ledger alt text; pass '' when the photo is decorative next to text that says the same. */
  alt?: string;
  /** The sizes attribute: how wide the image renders. */
  sizes?: string;
  /** false only for the page's largest above-the-fold image (the hero), so it is not deferred. */
  lazy?: boolean;
  className?: string;
};

const esc = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

/** A <picture> with an AVIF source, a WebP fallback, explicit dimensions and lazy loading. */
export function picture(id: PhotoId, options: PictureOptions = {}) {
  const photo = PHOTOS[id];
  const { base = '', sizes = '100vw', lazy = true, className = '' } = options;
  const alt = options.alt ?? photo.alt;
  const [w, h] = photo.ratio === '16x9' ? [16, 9] : [4, 3];
  const first = photo.widths[0]!;
  const file = (width: number, ext: string) => `${base}imagery/${photo.id}-${photo.ratio}-${width}.${ext}`;
  const set = (ext: string) => photo.widths.map((width) => `${file(width, ext)} ${width}w`).join(', ');
  return `<picture${className ? ` class="${className}"` : ''}><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img src="${file(first, 'webp')}" srcset="${set('webp')}" sizes="${sizes}" width="${first}" height="${(first / w) * h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"></picture>`;
}
