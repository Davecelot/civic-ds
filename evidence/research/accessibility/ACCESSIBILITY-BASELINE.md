# Accessibility and localization baseline

Universal target: **WCAG 2.2 AA**.  
Jurisdiction-specific legal mappings live in documentation, never in component code.

## Universal baseline

- WCAG 2.2 AA is the system-wide normative target.
- Native HTML behavior takes precedence over ARIA; use ARIA only when platform behavior is insufficient.
- WAI-ARIA Authoring Practices informs keyboard contracts.
- Accessibility applies to every layer: foundations, components, patterns, templates, Storybook, Figma assets, and public documentation.
- The public accessibility statement must include conformance target, known limitations, testing methods, and a feedback route.

## Universal success criteria focus

- Keyboard operation and visible focus for every interactive component.
- Target sizing using a system default stricter than the WCAG 2.2 minimum.
- Contrast for text, non-text UI, focus indicators, and icon meaning.
- Reflow at narrow widths and 400% zoom; no loss of content or functionality.
- 200% text resizing without overlap or loss.
- Text spacing tolerance.
- Content on hover/focus is dismissable, hoverable, and persistent.
- Motion respects reduced-motion preferences.
- Forced-colors/Windows High Contrast support without relying on shadows alone.
- No orientation lock.
- No memory, transcription, or puzzle-based authentication without an alternative.
- Error identification, suggestion, and prevention for high-consequence submissions.
- Consistent navigation, help placement, and identification.

## Forms and authentication

- Every field has a visible label.
- Hints and errors are programmatically associated.
- Error summary is paired with inline messages and focus recovery.
- Legal/financial/consequential submissions support review, correction, or reversible confirmation.
- Authentication supports password managers, paste, passkeys or equivalent non-puzzle methods, and accessible recovery.
- No CAPTCHA as a default accessibility barrier.
- No paste blocking.
- Session timeout warnings are announced and recoverable.

## Localization and RTL

- Use logical CSS properties and tokens; never hard-code left/right meaning.
- Components must pass mirrored RTL testing.
- Icons must be evaluated for directional meaning; do not mechanically mirror every icon.
- Dates, numbers, currency, names, addresses, and phone formats must be locale-aware.
- Date input uses structured locale-appropriate fields, not free-text parsing.
- `lang` is documented for page and fragment-level use.
- Accessible names, errors, and hidden labels go through the same translation pipeline as visible text.
- Components must handle long German-style translations without fixed widths.
- Font stacks must document multilingual glyph coverage or explicit fallbacks.
- Missing translations must never produce blank or bracketed production text; show the fallback language and communicate availability clearly.

## Testing model

Automated testing is necessary but not sufficient:

- axe-core and related automated checks in every component test suite.
- Keyboard-only pass per component and template.
- Screen-reader coverage across a rotating matrix, including at least NVDA/Firefox, JAWS/Chrome, VoiceOver/Safari on macOS and iOS, and TalkBack/Chrome on Android over time.
- Zoom 200% and 400%, narrow-width reflow, text spacing, and orientation tests.
- Forced-colors and reduced-motion emulation.
- RTL mirror testing.
- Long-string and language-change testing.
- Synthetic data only; no real personal data in examples, screenshots, fixtures, or demos.
- No live third-party identity, payment, SMS, email, analytics, or captcha services in demos.

## Quality gates

For every component:

1. Automated accessibility checks pass.
2. Keyboard contract documented and verified.
3. Screen-reader behavior documented and tested.
4. Contrast, focus, and target sizing verified against tokens.
5. Reflow, zoom, spacing, orientation, forced-colors, and reduced-motion checks pass.
6. RTL and long-string checks pass.
7. Accessibility notes include known limitations and prohibited uses.

For every release:

1. Accessibility statement and evidence pack regenerated.
2. Demo data and external-call audit completed.
3. `lang`/RTL coverage reviewed across all templates.
4. Jurisdiction mapping refreshed in documentation.
5. Documentation itself passes the same accessibility gates.
6. Known issues and deprecation notices published.
7. Statement clearly says system use supports but does not automatically confer adopter compliance.
