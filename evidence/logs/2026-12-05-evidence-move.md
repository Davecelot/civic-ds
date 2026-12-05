# Evidence move — 2026-12-05

## Product repository state

- Product repository: `/Users/die/Desktop/civic-ds`
- Working state after the merge commit: uncommitted reference updates and decision record; merged history begins at `e96c83b` (`git subtree add --prefix=evidence … main` from `civic-ds-evidence/main`, 22 hand-authored Markdown files, 5 commits).
- Evidence source repository: `/Users/die/Desktop/civic-ds-evidence`, branch `main`, clean working tree before the move; latest evidence commit `f45496f`.

## Decision

- SB-0130 (accepted): move process evidence into the product repository at `evidence/`, preserving history. Process evidence remains process-only; evidence is not required by adopters and not presented as product documentation.
- Supersedes the earlier sibling-repository separation. The pre-move charter and name-validation records keep their original wording as historical records.

## Changes

- Merged `civic-ds-evidence/main` into `evidence/` with `git subtree add` (history preserved).
- Updated the `civic-evidence` skill to use `evidence/`, an evidence-only commit cadence, and repository-relative paths.
- Updated `.opencode/commands/evidence.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `AGENTS.md`, and `README.md` from sibling references to `evidence/`.
- Updated the current `evidence/README.md` and `evidence/logs/INDEX.md`; historical evidence records were left unchanged.

## Verification

- Evidence source working tree was clean and had no remotes before the move.
- `git subtree add` completed without conflict and reported `Added dir 'evidence'`.
- After the move, a fresh clone of this repository contains the evidence history and current evidence records.
- Licensing and privacy review of `evidence/` contents: not yet performed. Until it is, keep synthetic-only content and no official marks.

## Follow-up

- Complete the licensing and privacy review of `evidence/` before public publication.
- If the review requires withholding contents, move them back to a private repository by a new decision; do not rewrite published history silently.
- Restore the missing evidence templates (`evidence/assets/LOG-TEMPLATE.md`, `AUDIT-TEMPLATE.md`, `RELEASE-TEMPLATE.md`) or update the skill references.
