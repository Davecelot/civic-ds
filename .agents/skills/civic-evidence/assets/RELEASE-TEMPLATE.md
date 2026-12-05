# Release evidence — {version}

## Scope

- Product repository: `/Users/die/Desktop/civic-ds`
- Release commit: `{short-sha}`
- Target outputs: {library / Storybook / docs / package / other}

## Gates

| Gate | Command | Result | Evidence |
| --- | --- | --- | --- |
| Deterministic checks | `npx sketchbook check` | pass / fail | {path} |
| Lint | `npm run lint` | pass / fail | {path} |
| Typecheck | `npm run typecheck` | pass / fail | {path} |
| Behavior tests | `npm run test:component` | pass / fail | {path} |
| Harness self-test | `npm run test:harness` | pass / fail | {path} |
| Library build | `npm run build` | pass / fail | {path} |
| Storybook build | `npm run build-storybook` | pass / fail | {path} |
| Docs build | `npm run docs:build` | pass / fail | {path} |
| Security review | security-guardian | GO / REVIEW NEEDED | {path} |
| License and asset review | {reviewer} | pass / fail | {path} |

## Known limitations

- {Explicitly not shipped or deferred.}

## Evidence links

- {audit, screenshots, decision or changelog links}
