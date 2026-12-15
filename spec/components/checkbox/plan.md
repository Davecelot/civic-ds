---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-07
approved-contract: sha256:d1234e9ffe31b024c681a3ad1cb6ebca221371ed9903388d6347c1b19b2dc3ee
approved-plan: sha256:e03d5484d78a15baad20f039b4c688452ed4a87d8854fd79d8d1b85cfd2d9cce
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:bdbb6faf0440e7b87ac40c0a29452ba19fc560bfb2d8b4f5dc2dd3121e38b9b1
confirmed-by: Davecelot
---

# Plan: Checkbox (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-checkbox` according to `spec/components/checkbox/contract.json`: A checkbox with its label, description and error laid out beside it, taking part in forms.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/checkbox/contract.json` |
| 2 | `src/components/checkbox/Checkbox.ts` |
| 3 | `src/components/checkbox/Checkbox.scss` |
| 4 | `src/components/checkbox/Checkbox.styles.ts` |
| 5 | `src/components/checkbox/Checkbox.stories.ts` |
| 6 | `src/components/checkbox/index.ts` |
| 7 | `playwright/tests/checkbox/checkbox.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/checkbox/checkbox.behavior.spec.ts`.

- label is the name; label click toggles; box 16px beside the label
- Space toggles; keyboard focus ring
- indeterminate is mixed and cleared by the first toggle; selected paints differently
- description and error in the accessible description; aria-invalid
- required: native required, aria-hidden asterisk, invalid after blur
- hide-label keeps the name
- input and change composed, once per toggle
- disabled cannot toggle
- form value only while checked, custom value, reset to attribute default, validity, disabled fieldset, errorMessage customError, label for
- Enter submits the form (implicit submission)
- axe clean on all stories

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: checkbox.
- Native approach: input type=checkbox.
- Accessible name: The label prop, through a native <label for> in the same shadow root..
- Keyboard `Tab`: move focus to and from the checkbox.
- Keyboard `Space`: toggles checked (native).
- Keyboard `Enter`: submits the form (implicit submission; the control has no form owner in its shadow root, SB-0009).
- ARIA: aria-describedby -> description and error ids (same root).
- ARIA: aria-invalid="true" when invalid.
- ARIA: indeterminate: native input.indeterminate exposes aria-checked="mixed".
- ARIA: required: native required; the asterisk is aria-hidden.
- ARIA: errorMessage: sets a customError validity, so the form blocks submission.
- WCAG references: 1.3.1, 1.4.1, 1.4.3, 1.4.11, 2.1.1, 2.4.7, 2.5.8, 3.3.1, 4.1.2, 4.1.3.

## Risks and known drift

- API shape: the reference implementation composes Field parts around Checkbox; shadow DOM requires them inside
- border color: the reference implementation default border-input is neutral-200; changed for WCAG 1.4.11
- focus ring: the reference implementation uses ring/50, below 3:1 (WCAG 1.4.11)
- selected state: not reflected: the attribute is the default restored by form reset

## Open questions

- Q0 (answered): Contract content drafted with the contract-author skill (visual reference, WAI-ARIA APG)? Answer/recommendation: Yes: APG checkbox pattern, label row beside the box..
- Q1 (answered): Is selected reflected to an attribute? Answer/recommendation: No. The attribute is the default that form reset restores (like native defaultChecked); selected is a property and attribute both read it at start..
- Q2 (answered): Is label required? Answer/recommendation: Yes, like Input. hide-label keeps it as the accessible name..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.

## Amendment 2026-12-07 (SB-0137 micro-interactions)

Status: **proposed; needs the owner's approval** (`sketchbook approve checkbox --by <name>`). Basis: SB-0137 point 5 (controls 100–150ms on `motion.easing.standard`; transform and opacity only; exit shorter than enter; reduced motion makes every change instant) and the Phase 1 inventory in `evidence/design/EXPRESSION-LAYER-PLAN.md`. Test-first: red against the current implementation, then green.

### Scope
The check and dash icons stay rendered (no longer `display: none`) and are hidden with `opacity: 0; transform: scale(0.5)`; checked or indeterminate shows the matching icon at `opacity: 1; transform: none`, transitioned over `checkbox.indicator.duration` on `checkbox.indicator.easing`. The unchecked state has a 0s duration, so the mark leaves at once (exit shorter than enter). Reduced motion: no transition. No stroke-dashoffset draw (SB-0137 allows transform and opacity only; contract Q3).

### Files (in order)
1. `spec/components/checkbox/contract.json`, `contract.md` (this amendment)
2. `playwright/tests/checkbox/checkbox.behavior.spec.ts` (new motion tests; record red)
3. `src/components/checkbox/Checkbox.scss` (icon visibility via opacity and transform, `/* sketchbook-allow-literal */` for 0.5)
4. `npm run generate` (rebuilds `src/components/checkbox/Checkbox.styles.ts` and token CSS)
5. `src/components/checkbox/Checkbox.stories.ts` (a story or play step that shows the motion, if the existing stories do not)

### Tokens
Adds `checkbox.indicator.duration` → `{motion.duration.instant}` and `checkbox.indicator.easing` → `{motion.easing.standard}`.

### Test plan (behavior spec, written first)
- after checking, the check icon has `transition-duration` 100ms for opacity and transform and ends at opacity 1, transform none
- after unchecking, the check icon is at opacity 0 at once (transition-duration 0s)
- indeterminate shows the dash with the same enter; check and dash are never both visible
- `page.emulateMedia({ reducedMotion: 'reduce' })`: transition-duration is `0s` and the mark is at its end state immediately
- forced colors: the mark stays visible when checked (existing check still passes)
- existing coverage (form value, validity, axe, screen-reader views) still passes

### Risks
- Icons that are always rendered must stay `aria-hidden` and pointer-transparent (they already are).
- Screen-reader snapshot files should not change; re-check `__screen-reader__` views.

### Open questions
- Q3 (contract, answered 2026-12-07): stroke-dashoffset versus fade and scale. Recommendation: fade and scale. Accepted by Davecelot, 2026-12-07.
