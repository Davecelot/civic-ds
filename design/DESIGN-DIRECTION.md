# Visual and design direction

Decision date: 5 December 2026.  
Demonstration brand inspiration: **Saint-Oradoux-près-Crocq, Creuse, France**.  
Status: exploratory direction, not a locked visual system.

## Intent

The demo must show that a small municipality can have a distinctive, modern, high-quality public site without copying a national government identity or using generic “lazy squares”. The neutral Civic DS core stays unbranded; Saint-Oradoux is one demonstration theme.

## Non-goals

- No official coat of arms, seal, flag, or municipal logo.
- No religious imagery despite the place name.
- No literal reproduction of regional heritage artifacts.
- No decorative gradients, glassmorphism, generic rounded cards, or visual filler.
- No layout complexity that harms legibility, RTL, low-bandwidth use, or accessibility.

## Themes to explore

### Direction A — Stone and Moor

- Granite-inspired neutrals with slate ink.
- Heather/moorland accent, not landscape gradients.
- Quiet, confident, place-rooted typography.
- Strong use of whitespace and generous line height.
- Suits a calm municipal site with high content density.

### Direction B — Ledger and Craft

- Editorial, rational, slightly utilitarian.
- Fine grid and typographic rhythm evoke public records and rural craft.
- Understated accent color and disciplined borders.
- Suits services, documents, forms, and transparency.

### Direction C — Civic Signal

- Higher-contrast, contemporary civic expression.
- Large but disciplined type, purposeful geometric structure, and strong service entry points.
- Modern without becoming decorative or consumer-like.

## Evaluation criteria

Each direction must prove:

1. Distinctiveness beyond generic web UI.
2. Feasibility with semantic tokens and Sketchbook foundations.
3. WCAG 2.2 AA contrast in light/dark modes.
4. RTL and logical-direction compatibility.
5. Long-string and multilingual behavior.
6. Service-first clarity and content density.
7. Extensibility across templates and future themes.
8. Open-licensed typography and assets.

## Visual principles

1. **Modern through typography, composition, and art direction**—not through excess decoration.
2. **Structured but human**: public services should feel trustworthy, legible, and local.
3. **Purposeful geometry**: shapes and rules should support hierarchy and meaning, not decorate emptiness.
4. **Color with meaning**: accents direct attention to action, alerts, and status.
5. **Material restraint**: texture and contrast are suggested, never noisy.
6. **Motion as reassurance**: subtle transitions, reduced-motion awareness, and no attention-seeking animation.
7. **Evidence-friendly**: every visual choice must map to tokens, not hardcoded styling.

## Typography requirements

- Open-licensed fonts only, likely OFL.
- Must support Latin with extended accents; multilingual fallback documented.
- Clear hierarchy across headings, body, controls, and errors.
- No restricted GOV.UK Transport or Helsinki Grotesk.
- Demo should avoid overused default sans choices unless justified by a stronger visual strategy.

## Icon and asset requirements

- Original or explicitly open-licensed icons only.
- SVG must work in forced colors.
- Directional icons must be RTL-reviewed.
- Illustration/imagery must use synthetic or openly licensed content only.

## Next design work

- Explore the three directions in Storybook and Figma from the same token layer.
- Compare accessibility, RTL, long strings, and service-template fit.
- Select one direction before locking brand tokens.
- Record screenshots and rationale in the evidence workspace.
