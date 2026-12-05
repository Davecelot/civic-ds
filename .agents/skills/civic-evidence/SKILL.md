---
name: civic-evidence
description: >
  Capture and maintain Civic DS process evidence in the `evidence/`
  directory of this repository: product commits, commands and results,
  decisions, audits, screenshots, defects and release evidence. Trigger:
  finishing work, running quality gates, recording a decision or release,
  adding visual evidence, or answering "what happened?" in the project.
---

# Civic Evidence

## When to use

Use this skill when:

- A product task reaches a checkpoint or is complete.
- A command run produces a result that supports a later decision.
- A governance, accessibility, parity, security or release decision is made.
- A screenshot or defect should be attached to a product change.
- A reviewer asks how the current state was reached.

Do not use this skill for:

- Publishing adopter documentation or generated product outputs: those belong
  in the product repository.
- Storing secrets, real citizen data, or any confidential material.
- Replacing product-local Sketchbook evidence files such as `approved.json`
  and `evidence.json`.

---

## Critical patterns

### 1. Evidence stays process-only

The product repository must work on its own. The `evidence/` directory records
process evidence only. Do not make product code, contracts or generated outputs
depend on evidence, and do not copy generated product artifacts into `evidence/`.

### 2. Claim only what actually ran

Record exact commands, their pass/fail state, and the product commit or working
state. Do not say a review, check, test or screenshot exists unless its artifact
is available. If a check was skipped or blocked, say so.

### 3. Match commit cadence

A product commit should be matched by an evidence commit. In this repository,
record it as an evidence-only commit: a commit that touches only `evidence/`.
If the product commit hash was not known at planning time, update the evidence
entry with it immediately after committing. Never invent a hash.

### 4. Human approvals stay human

Sketchbook approvals and audit approvals are performed by a named person. The
skill records the approval and links to it; it never substitutes an agent
statement for a person's approval.

### 5. Visual evidence is evidence

For interface-facing work, link screenshots showing the relevant states:
light and dark, desktop and 320px, RTL and long strings when applicable. Store
them under `evidence/assets/screenshots/`.

---

## Decision tree

```text
Is this a routine checkpoint?         -> logs/<YYYY-MM-DD>.md
Is it a decision?                     -> the relevant evidence record + log entry
Is it an audit, check or defect?      -> audits/<YYYY-MM-DD>-<topic>.md
Is it a release?                      -> releases/<version>.md
Is it visual?                         -> evidence/assets/screenshots/ + a log link
Is it generated product output?       -> keep it outside evidence/
```

---

## Log format

Use the templates in `evidence/assets/`:

- `LOG-TEMPLATE.md` for daily checkpoints.
- `AUDIT-TEMPLATE.md` for audit and defect records.
- `RELEASE-TEMPLATE.md` for release evidence.

Every entry names the product repository state, commands and results, decisions,
follow-up work and the linked evidence file.

---

## Commands

```bash
git -C /Users/die/Desktop/civic-ds rev-parse --short HEAD   # product commit
git -C /Users/die/Desktop/civic-ds status --short --branch  # product state
npx sketchbook check                                        # deterministic gates
npm run lint
npx tsc --noEmit
git status --short -- evidence                              # evidence state
```

The evidence workspace lives in this repository at `evidence/`.

---

## Resources

- `evidence/assets/LOG-TEMPLATE.md`: daily checkpoint template.
- `evidence/assets/AUDIT-TEMPLATE.md`: audit, gate or defect template.
- `evidence/assets/RELEASE-TEMPLATE.md`: release evidence template.
- `../contract-author/SKILL.md`: contract and approval workflow.
- `../a11y-checker/SKILL.md`: accessibility audit workflow.
- `../security-guardian/SKILL.md`: advisory security review workflow.
