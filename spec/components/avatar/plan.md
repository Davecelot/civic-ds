---
stage: ready
next: Done. A person moves the registry status on (beta, then stable with the audits R1 asks for).
basis: SB-0011
test-first: unverified (pre-record, green)
approved-by: die
approved-on: 2026-11-08
approved-contract: sha256:1a4f61336ed241fdfcd90ea6fb25ca624501b417f4c41cf1e14dfdf842943877
approved-plan: sha256:73c897dbd1a5e07ca3911924430158c37aa1cbc996fba9f7093a1e56ecd3f4d4
carried-by: triage
carried-reason: Coverage aligned to recorded passing test titles and the lifecycle decision cited by promote; no API, tokens, anatomy or behavior change.
carried-on: 2026-12-15
carried-diff: sha256:39a6a7cea1940ac81a09751c04dac0122397a6943468cb52fe98163a7809930f
confirmed-by: Davecelot
---

# Plan: Avatar (retrospective, pre-record)

Status: **Approved under SB-0011 (owner, 2026-11-08); reconstructed on 2026-12-05.**
Record note: this component predates Sketchbook's recorded plan/evidence system. The original test-first order was not recorded, so Sketchbook's backfill record will state `test-first: unverified (pre-record)`. This is current governance documentation, not a claim that this file was written before implementation.

## Scope

Implement and maintain `civic-avatar` according to `spec/components/avatar/contract.json`: A circular picture or initials that represent a person or entity, with an optional status badge and an overlapping group (a family of Web Components).. This retrospective plan records the approved planning scope for the already-implemented component.

## Files (in build order)

| Step | File |
| --- | --- |
| 1 | `spec/components/avatar/contract.json` |
| 2 | `src/components/avatar/Avatar.ts` |
| 3 | `src/components/avatar/AvatarImage.ts` |
| 4 | `src/components/avatar/AvatarFallback.ts` |
| 5 | `src/components/avatar/AvatarBadge.ts` |
| 6 | `src/components/avatar/AvatarGroup.ts` |
| 7 | `src/components/avatar/AvatarGroupCount.ts` |
| 8 | `src/components/avatar/context.ts` |
| 9 | `src/components/avatar/Avatar.scss` |
| 10 | `src/components/avatar/Avatar.styles.ts` |
| 11 | `src/components/avatar/Avatar.stories.ts` |
| 12 | `src/components/avatar/index.ts` |
| 13 | `playwright/tests/avatar/avatar.behavior.spec.ts` |

## Test plan (current verification)

Behavior spec: `playwright/tests/avatar/avatar.behavior.spec.ts`.

- all six elements registered
- 32/24/40px circles; size reflects
- image shown and fallback hidden once loaded
- slow image keeps the fallback until it loads
- failed image and src change back to a bad source keep or restore the fallback
- fallback-only colors and size
- image alt is the accessible name; hidden parts out of the tree
- fallback label: role img, name set before first render; no role without label
- badge geometry (30%, bottom end, ring), icon hidden at small
- badge label or aria-hidden
- group overlap and ring
- group count follows the largest avatar size, icon size
- count colors, authored group role and name kept
- loaded image with empty alt is named by the fallback label
- axe clean (all stories)

No original red record is claimed. For any future substantive change, the normal planning and test-first workflow applies.

## Accessibility approach

- Role/semantics: none (generic); the image has role img from the native img element.
- Accessible name: alt on civic-avatar-image; label on civic-avatar-fallback and civic-avatar-group-count (role img); label on civic-avatar-badge. Without a label, plain text inside the fallback or count is read as text..
- ARIA: image: native img with alt; empty alt makes it decorative.
- ARIA: fallback: with label set, role=img and aria-label are set before first render.
- ARIA: group count: with label set, role=img and aria-label are set before first render.
- ARIA: badge: with label set, role=img and aria-label; otherwise aria-hidden=true.
- ARIA: the hidden image or fallback is removed from the accessibility tree (hidden attribute).
- ARIA: data-image-status and data-size are presentation-only host attributes.
- ARIA: civic-avatar-image with an empty alt takes the sibling civic-avatar-fallback label as the image alt, so the avatar keeps its name once the image replaces the fallback.
- WCAG references: 1.1.1, 1.4.3, 1.4.11.

## Risks and known drift

- badge size: reference uses fixed 8, 10 and 12px; the size scale has no such tokens
- naming: reference has no way to name initials or the badge
- image clipping: reference clips the root with overflow hidden, which also cuts the badge ring
- fixed proportions: no semantic token expresses a ratio of the avatar size; sizes themselves come from the media size tokens

## Open questions

- Q1 (answered): How do the image and the fallback coordinate across shadow roots? Answer/recommendation: Context from civic-avatar; status reflected in data-image-status..
- Q2 (answered): Name for initials and for the badge? Answer/recommendation: label props as described..
- Q3 (answered): Badge size tokens (8, 10 and 12px do not exist in the size scale)? Answer/recommendation: Badge diameter is 30% of the avatar size; logged as drift..

## Basis

- Original approval: SB-0011 (owner pre-approval for all waves).
- Registry recovery: SB-0129 (Figma deferred; coded outputs first).
- Reconstructed retrospectively on 2026-12-05.
