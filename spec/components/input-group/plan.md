---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: Davecelot
approved-on: 2026-12-08
approved-contract: sha256:f14a41f694ff6d6b9fabc3ed6ae7541f36011d8ded2807de12a7115e8d18fe67
approved-plan: sha256:a1219bfc2ba19c1a98fdec179d913942e406d914d0d501bf37d2a0721ee1fdd0
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:1237eb68dd877de71658f94184b573629f72636d393b7247901317f2d2a0b247
confirmed-by: Davecelot
---

# Plan: InputGroup (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-input-group` according to `spec/components/input-group/contract.json`: One bordered shell around a text input or textarea with addons (icons, text, buttons) before, after, above or below it.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/input-group/contract.json` |
| 2 | `src/components/input-group/InputGroup.scss` |
| 3 | `src/components/input-group/InputGroup.stories.ts` |
| 4 | `src/components/input-group/InputGroup.styles.ts` |
| 5 | `src/components/input-group/InputGroup.ts` |
| 6 | `src/components/input-group/InputGroupAddon.ts` |
| 7 | `src/components/input-group/InputGroupButton.ts` |
| 8 | `src/components/input-group/InputGroupText.ts` |
| 9 | `src/components/input-group/index.ts` |
| 10 | `playwright/tests/input-group/input-group.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/input-group/input-group.behavior.spec.ts`.

- shell height and token border; slotted civic-input and native input draw none
- addon order by align; block addons stack
- focus ring on the shell for the control only, no second ring
- validation error: shell color and aria-invalid on the slotted control
- addon click focuses the control, button click does not
- role=group only with aria-label
- icon-only button named by aria-label, click composed
- variant, disabled, submit pass through
- addon text color token
- slotted civic-textarea: shell ring, no second ring, addon click focuses it
- button name follows text edited in place
- axe clean (nine stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: group.
- Native approach: input, textarea.
- Accessible name: The control keeps its own name: civic-input needs label (use hide-label), a native control needs aria-label or an external label. The shell exposes role=group named by the host aria-label only when one is set. Icon-only civic-input-group-button children need aria-label..
- Keyboard `Tab`: control, then each addon button in DOM order.
- Keyboard `Enter`: in a text input, submits through the control; on an addon button, activates it.
- ARIA: group: role="group" with the forwarded aria-label, only when set.
- ARIA: validation="error": aria-invalid="true" on the slotted control (native, or the host of civic-input / civic-textarea).
- ARIA: addon icons are decorative; mark them aria-hidden.
- ARIA: clicking an addon outside a button moves focus to the control.
- ARIA: civic-input-group-button passes its slotted text to the inner button as the name and updates it when the text changes, including edits to a text node in place; an aria-label on the host wins.
- WCAG references: 1.3.1, 1.4.3, 1.4.11, 2.4.7, 3.3.1, 4.1.2.

## Follow-up amendment 2026-12-08 (instant focus)

Status: **approved and recorded** (`npx sketchbook approve input-group --by Davecelot`, 2026-12-08). Test-first: red **1 of 26** against the pre-amendment implementation, then green **0 of 26** (`npx sketchbook evidence red/green input-group`); `npx sketchbook evidence ready input-group` passed.

SB-0137 says focus is instant. The shell border colour currently transitions with the control's transition, so it visibly eases to the ring colour when focus changes. The amendment keeps the public API and tokens unchanged: remove `border-color` from the shell's `transition-property`, document that the focus border is instant, and add the behavior assertion. Unrelated non-border transitions are unchanged.

## Risks and known drift

- placeholder color: slotted native inputs keep the browser placeholder color; ::slotted cannot be followed by ::placeholder
- focus ring: the visual reference uses ring/50; the invalid focus ring is solid destructive, not the reference 20% tint, so focus differs from invalid at rest (WCAG 2.4.7, 1.4.11)
- group button submit: the visual reference renders a plain button in the page tree; the inner civic-button here sits in a shadow root outside the form. name and value are not supported
- disabled shell: the visual reference dims the whole group when its control is disabled; here the control and buttons dim themselves (Q3)

## Open questions

- Q1 (answered): How is the slotted civic-input made to look borderless inside the shell? Answer/recommendation: Slotted rules override the Input tokens..
- Q2 (answered): How does the shell show focus and invalid when :has() cannot cross shadow trees? Answer/recommendation: data-focused from focusin/focusout; explicit validation prop..
- Q3 (answered): A disabled shell? Answer/recommendation: Deferred..
- Q4 (answered): Placeholder color of a slotted native input? Answer/recommendation: Browser default placeholder for native controls..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
