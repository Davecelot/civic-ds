---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:bebbb7bb0efd80fae7e4d3e822884a459e9c0a7b32ebe33f7777105e9557d5dc
approved-plan: sha256:e2b736766fa8adf91bcf94abb2a12ec48b4e630089660371b70a33948bc3a990
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:417d389207edd4911c03404253ff1ecbd9e032e9faa876601eaa0983937601db
confirmed-by: Davecelot
---

# Plan: Button (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-button` according to `spec/components/button/contract.json`: The control people press to do one thing now: run an action, submit or reset its form, or, with href, open a link styled as a button.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/button/contract.json` |
| 2 | `src/components/button/Button.ts` |
| 3 | `src/components/button/Button.scss` |
| 4 | `src/components/button/Button.styles.ts` |
| 5 | `src/components/button/Button.stories.ts` |
| 6 | `src/components/button/index.ts` |
| 7 | `playwright/tests/button/button.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/button/button.behavior.spec.ts`.

- native button + name
- variant colors from component tokens
- contract heights, square icon sizes
- Enter/Space, keyboard-only focus ring
- disabled: no click, out of tab order, dimmed
- loading: no click, focusable, aria-busy/aria-disabled, spinner + label
- submit with name/value, reset, default type
- href renders a link; disabled removes href
- icon size named by forwarded aria-label
- one-time missing-name warning
- axe clean (matrix, loading)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: button.
- Native approach: button.
- Accessible name: Default slot text. Host aria-label is forwarded to the inner control. aria-labelledby and aria-describedby are not forwarded: ID references do not resolve across shadow roots (SB-0009)..
- Keyboard `Enter`: activate.
- Keyboard `Space`: activate.
- Keyboard `Tab`: move focus in and out, also while loading.
- ARIA: loading: aria-busy="true" and aria-disabled="true"; stays focusable (fix over native disabled).
- ARIA: disabled: native disabled; as a link, role="link" without href and aria-disabled="true".
- ARIA: disabled wins over loading: no spinner, not busy.
- ARIA: icons and spinner are aria-hidden.
- ARIA: host.click() activates the inner control and is ignored while disabled or loading.
- WCAG references: 1.4.3, 1.4.11, 2.1.1, 2.4.7, 2.4.11, 2.5.8, 4.1.2.

## Risks and known drift

- dark outline background: the reference implementation uses input/30 in dark; not reproduced yet
- focus ring: the reference implementation uses ring/50 plus border-ring; changed for WCAG 1.4.11
- sizes: current the reference implementation Button also has xs; older the reference implementation did not
- form association: not the shared FormAssociated mixin: a button has no value or validity of its own
- spinner size: the reference implementation sizes the spinner with utility classes

## Open questions

- Q1 (answered): Icon-only buttons: label prop on Button, or a separate component? Answer/recommendation: size=icon | icon-tiny | icon-small | icon-large on Button, named with aria-label (forwarded). No separate Icon Button..
- Q2 (answered): Loading: keep the label with a spinner, or replace it? Answer/recommendation: Spinner before the visible label, dimmed, with the a11y fixes: stays focusable, aria-busy, aria-disabled..
- Q3 (answered): Sizes? Answer/recommendation: Sizes: medium, tiny, small, large, icon, icon-tiny, icon-small, icon-large (SB-0006)..
- Q4 (answered): Should Button render a link when it navigates? Add an href prop that renders a native <a> with button styling? Answer/recommendation: Yes (SB-0006): href renders <a part="button">; links keep link semantics..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve button --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
Pressed feedback: `transform: scale(0.98)` on `[part=button]:active` for enabled, non-loading, non-link buttons, transitioned over `button.press.duration` on `button.press.easing`, back over the same duration on release. Loading: the spinner fades in (opacity, `@starting-style`) over `button.transition-duration`; the leading icon leaves at once; the label does not move. Reduced motion: no scale, no fade (`a11y.respect-reduced-motion` plus the scale rule inside `prefers-reduced-motion: no-preference`). `transform` is added to the existing transition list only for the press.

### Files (in order)
1. `spec/components/button/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/button/button.behavior.spec.ts` (new motion tests; record red)
3. `src/components/button/Button.scss` (press rule with `/* sketchbook-allow-literal */` for 0.98, spinner fade)
4. `npm run generate` (rebuilds `src/components/button/Button.styles.ts` and token CSS)
5. `src/components/button/Button.stories.ts` (a story or play step that shows the motion, if the existing stories do not)

### Tokens
Adds `button.press.duration` → `{motion.duration.instant}` and `button.press.easing` → `{motion.easing.standard}`. The spinner fade reuses `button.transition-duration` / `button.transition-easing` (fast, standard).

### Test plan (behavior spec, written first)
- while the mouse is held down on a primary button (`page.mouse.down()`), computed `transform` is `matrix(0.98, 0, 0, 0.98, 0, 0)` and `transition-duration` for transform resolves to 100ms (the `motion.duration.instant` value)
- no scale while `disabled`, while `loading`, or for `variant=link`
- setting `loading` gives the spinner part a running opacity transition (or `@starting-style` start of 0) with the fast duration; the label box does not move (bounding box unchanged)
- `page.emulateMedia({ reducedMotion: 'reduce' })`: transform stays `none` while pressed and transition-duration is `0s`; the spinner is at opacity 1 at once
- existing coverage (activation, focus, aria-busy, axe) still passes

### Risks
- A scale on `:active` can blur text for a frame on some displays; 0.98 is small and transform-only (no layout).
- Keyboard: `:active` on a held Space applies the scale too; activation timing is unchanged.
- The literal 0.98 raises a T5 warning until a semantic token exists (Q5).

### Open questions
- Q5 (contract, answered 2026-12-07): literal versus a semantic `motion.scale.press` token. Recommendation: literal now. Accepted by Davecelot, 2026-12-07.
