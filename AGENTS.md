# Design system instructions

This project uses the Sketchbook CLI and a contract-first design system. Read `docs/harness.md` for the initial installation inventory and `docs/cli.md` or run `npx sketchbook help` for commands. The inventory may not reflect later changes; inspect the project and run `npx sketchbook doctor` for current status. Consult `harness.config.json` for the project's choices and `AGENT-WORKFLOWS.md` for task-specific guidance.

- Treat `brand.config.json`, `spec/tokens/semantic/`, component contracts and plans in `spec/components/`, and `spec/registry.json` as source of truth. Follow the existing contracts and decisions when changing components.
- The active public outputs are the coded library, Storybook and the documentation site. Design-file realization is out of scope (SB-0143, superseding the SB-0129 deferral); do not reintroduce design synchronization without a new accepted decision.
- Run the Civic evidence workflow (`civic-evidence`) for checkpoints, audits, releases and decisions. A product task is not complete until its required product evidence and matching record under `evidence/` exist.
- Human approvals and audit approvals stay human. Do not run `sketchbook approve` or sign an audit on someone's behalf without their explicit instruction.
- Use the specialist skills and bounded review agents rather than claiming an independent review did not happen.
- Generated files under `generated/`, `src/components/*/*.styles.ts`, `src/index.ts`, and `spec/tokens/interface.json` are rebuilt with `npm run generate`. Use `npx sketchbook tokens rebuild --dry-run --yes` to review a foundation rebuild; hand edits are tracked as overrides.
- Use `npx sketchbook status`, `doctor`, and `check` to inspect the project; use `npx sketchbook help <command>` for supported options. Run appropriate tests and `npm run check` after changes.
- Do not modify settled decisions in `spec/decisions/DECISIONS.md`; add a superseding decision instead. For a complete HTML page using this library, provide a level-one heading and a main landmark.
- Component tokens reference semantic tokens, and semantic tokens reference foundation tokens. Rename interface tokens through `npx sketchbook tokens rename`.
- Run `npx sketchbook doctor` to see the selected integrations and their setup status. Use the CLI and Git checks in any client.
