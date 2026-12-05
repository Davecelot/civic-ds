# Name and identifier validation

Date: 5 December 2026.

## Working identifiers

| Item | Value | Status |
|---|---|---|
| Human-readable system name | Civic DS | Working name for development |
| npm package name | `@civic-ds/core` | Candidate |
| npm scope | `@civic-ds` | Candidate |
| Custom-element prefix | `civic` | Chosen for init |
| CSS custom-property prefix | `--civic-*` | Chosen for init |
| Product folder | `~/Desktop/civic-ds` | Created by Sketchbook init |
| Evidence folder | `~/Desktop/civic-ds-evidence` | Created and committed |

## Registry checks performed

- `https://registry.npmjs.org/civic-ds` returned **not found**.
- `https://registry.npmjs.org/@civic-ds%2Fcore` returned **not found**.

This confirms the package name was unclaimed at check time, but does not reserve it. A real reservation requires npm login and publication planning.

## Rationale

- The name stays jurisdiction-neutral.
- The Saint-Oradoux demonstration brand is intentionally not part of the product name.
- The `civic` prefix is short, semantic, and easy to scan in generated markup.

## Before public release

1. Reserve the npm scope/package under a project account.
2. Confirm no conflicting open-source project or trademark issue for the chosen public name.
3. Recheck domain and social handle availability only if needed.
4. Ensure white-label forbidden terms keep municipal branding out of the neutral core.
5. Record the final public name and publish plan here and in the product repository.
