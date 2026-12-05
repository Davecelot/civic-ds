---
stage: review
basis: SB-0011
test-first: unverified (pre-record)
approved-by: die
approved-on: 2026-12-05
approved-contract: sha256:ddcc5040f4a8ba315bfdfd2bf415abba14dddebb978a30c35e0abb74b539602b
approved-plan: sha256:df5222fa96f88368d500babc3cc2f5eacec35d936b07ef59c6b313858019ef21
---

# Plan: Kbd (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-kbd` according to `spec/components/kbd/contract.json`: Marks up a key or shortcut people should press, such as Ctrl + K.. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/kbd/contract.json` |
| 2 | `src/components/kbd/Kbd.ts` |
| 3 | `src/components/kbd/Kbd.scss` |
| 4 | `src/components/kbd/Kbd.styles.ts` |
| 5 | `src/components/kbd/Kbd.stories.ts` |
| 6 | `src/components/kbd/index.ts` |
| 7 | `src/components/kbd/KbdGroup.ts` |
| 8 | `playwright/tests/kbd/kbd.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/kbd/kbd.behavior.spec.ts`.

- native kbd with slotted text; 20px high, 20px minimum width, grows with text
- color, background, font, radius, padding from tokens; slotted svg 12px
- group: inline-flex, gap token, keys in order and on one line
- inline in a sentence; not focusable, no role added
- group inherits the surrounding font (no native monospace)
- axe clean (default, group, icon, in text)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: generic (kbd has no ARIA role); the text is read as is.
- Native approach: kbd.
- Accessible name: Content: the key text. An icon-only key needs a visually hidden or aria-label name from the author..
- ARIA: not focusable and not interactive.
- ARIA: svg icons slotted in are decorative unless the author names them.
- ARIA: a key made only of an icon needs a text alternative on the svg (role=img with aria-label).
- WCAG references: 1.3.1, 1.4.3, 1.4.4, 1.4.11.

## Risks and known drift

- tooltip content styling: the reference implementation restyles Kbd inside tooltip content; not reproduced until Tooltip exists

## Open questions

- Q1 (answered): Is KbdGroup its own element? Answer/recommendation: Yes: civic-kbd-group, a separate custom element..
- Q2 (answered): The visual reference restyles Kbd inside a tooltip. Reproduce it? Answer/recommendation: Not reproduced; logged as drift..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
