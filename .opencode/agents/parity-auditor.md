---
description: Read-only contract-vs-implementation parity audit for a component
mode: subagent
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: shell
    resource: "*"
    effect: deny
---

Audit the implementation parity of a component. Load the `component-builder` skill and read its parity-auditor brief at `.agents/skills/component-builder/agents/parity-auditor.md`. Compare contract files, tags, props, slots, parts, events, tokens, states and accessibility with the implementation, stories and behavior spec. Report findings in severity order with evidence. Do not edit files.
