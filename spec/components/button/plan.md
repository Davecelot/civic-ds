---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:eb85e2c35f63bc7ddd7e05672485216037fec8a26412bb196fc63c9cc069e963
approved-plan: sha256:afba6ce0a89e3dc75db7c751ec6f639531801c4b914dc17d01c4d74c1bff9e21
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
