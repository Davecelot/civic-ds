# Open font decision

Date: 5 December 2026.  
Decision: use **IBM Plex Sans + IBM Plex Serif** as the initial Saint-Oradoux demonstration pairing, with **IBM Plex Sans Arabic** staged as the first RTL sibling.

## Selected fonts

| Role | Family | License | Rationale |
|---|---|---|---|
| UI, headings, labels, body | IBM Plex Sans | OFL 1.1 | Civic-appropriate, highly legible, extended Latin/Cyrillic/Greek coverage, coherent Arabic sibling. |
| Long-form guidance | IBM Plex Serif | OFL 1.1 | Pairs with Plex Sans and improves dense service content readability. |
| Future RTL | IBM Plex Sans Arabic | OFL 1.1 | Maintains visual and metric coherence for Arabic/RTL; not loaded until an RTL demo needs it. |

Sources: [IBM Plex repository](https://github.com/IBM/plex), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Serif](https://fonts.google.com/specimen/IBM+Plex+Serif), [IBM Plex Sans Arabic](https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic).

## Conservative fallback

**Source Sans 3 + Source Serif 4**, OFL 1.1, if Plex introduces integration or license/attribution problems. USWDS-proven and broad coverage, but less distinctive and needs a separate Arabic fallback.

## Constraints

- Open licenses only.
- No restricted government fonts such as GOV.UK Transport or Helsinki Grotesk.
- No third-party font CDN in the neutral core.
- Self-host fonts when feasible; avoid third-party privacy/availability dependencies.
- Use `font-display: swap` and preload only critical regular weights.
- Do not claim CJK/Arabic coverage without an explicit per-script strategy.

## Implementation notes

- The Saint-Oradoux brand may use Google Fonts as an early integration, but the public release should prefer self-hosted woff2 subsets.
- Font loading belongs to the demo brand/theme, not the neutral core.
- RTL support must not silently fall back to a mismatched system font; document per-script fallbacks.
- Reassess before public release if the demo needs additional scripts.
