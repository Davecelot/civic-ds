# Licensing decision

Decision date: 5 December 2026.  
Decision: **MIT for code; CC BY 4.0 for original documentation and original Figma assets**, with explicit third-party asset handling.

## Rationale

- MIT is familiar, permissive, and widely accepted in public-sector and open-source procurement.
- CC BY 4.0 allows original design assets and documentation to be reused, adapted, and improved while preserving attribution.
- This mirrors the strongest license-clean precedent in the benchmark: Helsinki’s MIT code plus CC BY Figma assets.
- Public-domain dedication was considered, but MIT provides a clearer contractual fallback across jurisdictions.

## Product licensing plan

| Layer | License |
|---|---|
| Component and token source code | MIT |
| Build scripts, tests, and tooling configuration | MIT |
| Original documentation and guides | CC BY 4.0 |
| Original Figma libraries and design assets | CC BY 4.0 |
| Original icons and illustrations | CC BY 4.0 unless an OFL/CC0 alternative is chosen |
| Fonts | OFL or equivalent open license only |
| Third-party dependencies | Their own licenses, recorded in an inventory |
| Demonstration brand and fictional content | CC BY 4.0, with clear “unofficial demonstration” labeling |

## Non-goals

- No government seals, coats of arms, flags, official logos, or restricted identity assets.
- No proprietary or restricted fonts such as GOV.UK Transport or Helsinki Grotesk.
- No code copied from repositories whose license was not verified, including Obelisco V2, UAE v4, or DSFR.
- No assumption that content guidance from Crown/OGL sources can be copied verbatim without adaptation and license compliance.

## Third-party reuse rules

Before any third-party code, font, icon, illustration, or documentation is reused:

1. Record the source URL and access date.
2. Record the exact license and scope.
3. Record whether it is code, content, design asset, or methodology inspiration.
4. Record the compatibility decision.
5. Record required attribution.
6. If any condition is missing, do not reuse.
7. Methodology inspiration is acceptable even when code or assets are not.

## Implementation tasks

- Add MIT `LICENSE` to the product repository.
- Add a CC BY 4.0 attribution policy for original documentation and Figma assets.
- Maintain a third-party license register in the product repository.
- Use only OFL or equivalent open fonts.
- Include attribution where required without implying municipal endorsement.
- Ensure generated Figma assets and documentation state their license.
- Add a release gate that rejects unverified third-party code or assets.

## Open point before first public release

- Validate the exact open font choices and any icon asset licensing.
- Validate npm package/scope availability before publication.
- Recheck third-party repositories whose status may have changed.
