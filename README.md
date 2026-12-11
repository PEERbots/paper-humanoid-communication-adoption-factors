# Analyzing Adoption Factors for Humanoid Robot Communication Features in Industry Contexts

Interactive companion paper website for **Dylan Thomas Doyle, Ross Mead, and Saad Elbeleidy** (*ACM DIS '26*, pp. 317–331, DOI: [`10.1145/3800645.3812900`](https://doi.org/10.1145/3800645.3812900)).

Built with [`@peerbots/core/papers`](https://github.com/PEERbots/peerbots-core), React 19, Vite, Tailwind CSS v4, and MDX.

## Highlights

- **Interactive Figure 1 (Social Robot Modality Alignment Framework)**: Radial SVG wheel across the Interaction, Organizational, and Narrative layers with a non-overlapping side inspector displaying verbatim **Table 2** alignment scales on hover, focus, or click.
- **Synchronized Table 2**: Full verbatim Table 2 with layer filtering and bidirectional hover/click highlighting linked to Figure 1.
- **De-identified Practitioner Quote Clouds**: Verbatim quotes from Section 4.2 grouped by alignment layer without participant IDs or job titles.
- **Fellowship Showcase Talk**: Full-width privacy-enhanced YouTube embed (`youtube-nocookie.com`).

## Local Development

```bash
npm install
npm run dev
```

## Deployment

Pushes to `main` automatically build and deploy to GitHub Pages via `.github/workflows/deploy-pages.yml`.
