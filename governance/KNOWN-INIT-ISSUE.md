# Sketchbook init issue found during scaffold

Date: 5 December 2026.  
Context: initializing a standalone Sketchbook project with `--prefix` in the same `init` command as brand/design options.

## Symptom

Both published CLI `0.12.0` and the local engine checkout failed when running:

```bash
sketchbook init --name "Civic DS" --prefix civic --design figma --start library --agent generic --dir civic-ds
```

with errors shaped like:

```text
ENOENT: no such file or directory, open '/var/folders/.../sketchbook-tokens-*/dark.css'
```

The failure was reproducible with `--dry-run`, `--design none`, and `--start blank`, and with an existing empty target folder.

## Diagnosis

`harness/commands/init.mts` calls `renamePrefix` before the foundation/semantic token generator. `renamePrefix` calls `regenerate`, which runs `buildTokens` before the fresh project’s foundation and semantic tokens exist. Style Dictionary therefore emits an empty light-mode CSS block and no dark-mode file, causing the later `readFile` to fail.

## Workaround used

Initialize **without** `--prefix`, then apply the prefix in a separate command after the scaffold exists:

```bash
sketchbook init --name "Civic DS" --design figma --start library --agent generic --dir civic-ds
cd civic-ds
npm run sketchbook -- prefix civic
```

This preserves the intended identifiers and avoids modifying the Sketchbook engine.

## Follow-up recommendation

- Report the init-order bug upstream.
- The fix should create foundation/semantic tokens before any prefix regeneration, or defer regeneration in `renamePrefix` when called from fresh init.
- Re-run the combined-prefix init path after the engine is fixed.
- This does not affect the Civic DS product architecture.
