import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

import brand from '../brand.config.json';
import snapshot from '../generated/foundation.snapshot.json';

/**
 * Branded Storybook shell (SB-0137, expression level L0: colour and type only, no decoration).
 * Every colour comes from the generated foundation snapshot, so a rebrand through brand.config.json
 * re-themes the manager on the next `npm run generate`. The wordmark is served from the brand static dir.
 */
const color = (path: string): string => {
  const raw = (snapshot as { color: Record<string, string> }).color[`color.${path}`];
  return raw ? (JSON.parse(raw) as string) : '';
};
const font = `'${brand.typography.family}', ${brand.typography.fallback}`;
const mono = `'${brand.typography.mono}', ui-monospace, monospace`;

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Civic DS · Saint-Oradoux (fictional demonstration)',
    brandImage: './saint-oradoux-wordmark.svg',
    brandUrl: '/',
    brandTarget: '_self',
    colorPrimary: color('brand.600'),
    colorSecondary: color('brand.600'),
    appBg: color('neutral.50'),
    appContentBg: color('white'),
    appPreviewBg: color('white'),
    appBorderColor: color('neutral.200'),
    appBorderRadius: 6,
    fontBase: font,
    fontCode: mono,
    textColor: color('neutral.950'),
    textInverseColor: color('white'),
    textMutedColor: color('neutral.600'),
    barTextColor: color('neutral.600'),
    barSelectedColor: color('brand.600'),
    barHoverColor: color('brand.700'),
    barBg: color('white'),
    inputBg: color('white'),
    inputBorder: color('neutral.400'),
    inputTextColor: color('neutral.950'),
    inputBorderRadius: 6,
  }),
});
