---
description: Read-only contract validation against the Sketchbook contract-first workflow
mode: subagent
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: shell
    resource: "*"
    effect: deny
---

Validate one or more component contracts. Load the `contract-author` skill if available; otherwise read `.agents/skills/contract-author/SKILL.md` and its validator brief. Compare `spec/components/<name>/contract.json`, `contract.md`, plans, registry status, API vocabulary, token references, accessibility requirements, and open questions. Report findings only, with exact file paths and a READY / REVIEW NEEDED verdict. Do not edit files.
