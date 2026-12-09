# Name validation — public npm beta

Date: 2026-12-09  
Decision context: SB-0142 / `evidence/governance/NPM-PUBLICATION.md`

## Final public identifiers

| Item | Value | Status |
|---|---|---|
| Human-readable system name | Civic DS | Unchanged |
| npm package | `@usesketchbook/civic-ds` | Chosen for first public npm beta |
| npm scope | `@usesketchbook` | Existing scope owned by the maintainer |
| Publisher account | `davecelot` | Existing npm maintainer |
| Version | `0.4.0` | Beta / pre-1.0 |
| Custom-element prefix | `civic` | Unchanged |
| CSS custom-property prefix | `--civic-*` | Unchanged |

## Registry checks

- `https://registry.npmjs.org/@usesketchbook/civic-ds` returned **not found** before publication.
- Existing public packages under the scope were checked: `@usesketchbook/cli` and `@usesketchbook/opencode-plugin`, both maintained by `davecelot`.
- `npm whoami` against the public registry returned `davecelot`.
- Local Git tags had no `v0.4.0*` tag, and the repository remote listed no tags.

## Superseded candidate

The earlier candidate `@civic-ds/core` recorded in `NAME-VALIDATION.md` is superseded by SB-0142. That historical record is retained as process evidence and is not rewritten.

## Rationale

- The existing `usesketchbook` scope ties the design-system showcase to its builder.
- A separate package keeps the consumer runtime independent of the Sketchbook harness.
- The human-readable name and `civic` prefixes remain jurisdiction-neutral.
- No municipal identity or demonstration-brand name is introduced into the package name.
