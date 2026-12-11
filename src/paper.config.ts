import type {
  PaperAffiliation,
  PaperAuthor,
  PaperLink,
  PaperSectionItem,
} from "@peerbots/core/papers";

const base = import.meta.env.BASE_URL;

export const PAPER_CONFIG = {
  venue: "ACM DIS '26 · pp. 317–331 · Singapore · CC-BY 4.0",
  title:
    "Analyzing Adoption Factors for Humanoid Robot Communication Features in Industry Contexts",
  authors: [
    {
      name: "Dylan Thomas Doyle",
      url: "https://www.linkedin.com/in/dylan-thomas-doyle-769067194",
      affiliationIndices: [1],
      corresponding: true,
    },
    {
      name: "Ross Mead",
      url: "https://www.linkedin.com/in/rossmead",
      affiliationIndices: [2],
    },
    {
      name: "Saad Elbeleidy",
      url: "https://www.linkedin.com/in/saadelbeleidy",
      affiliationIndices: [3],
    },
  ] satisfies PaperAuthor[],
  affiliations: [
    {
      name: "University of Colorado Boulder",
      logoUrl: `${base}logos/cu-boulder-logo.svg`,
      logoAlt: "University of Colorado Boulder logo",
      url: "https://www.colorado.edu/",
    },
    {
      name: "Semio",
      logoUrl: `${base}logos/semio-icon.png`,
      logoAlt: "Semio logo",
      url: "https://semio.ai/",
    },
    {
      name: "Peerbots",
      logoUrl: `${base}logos/peerbots-icon.svg`,
      logoAlt: "Peerbots logo",
      url: "https://peerbots.org/",
    },
  ] satisfies PaperAffiliation[],
  correspondingNote:
    "Corresponding author (dylan.doyle@colorado.edu) · Completed as part of the Peerbots Research Fellowship",
  links: [
    {
      label: "Paper PDF (ACM DL)",
      href: "https://dl.acm.org/doi/epdf/10.1145/3800645.3812900",
      kind: "pdf",
    },
    {
      label: "DOI: 10.1145/3800645.3812900",
      href: "https://doi.org/10.1145/3800645.3812900",
      kind: "external",
    },
    {
      label: "Showcase Talk",
      href: "#video",
      kind: "video",
    },
    {
      label: "BibTeX",
      href: "#bibtex",
      kind: "bibtex",
    },
  ] satisfies PaperLink[],
  sections: [
    { id: "abstract", label: "Abstract" },
    { id: "framework", label: "1. Figure 1: Alignment Wheel" },
    { id: "table-2", label: "2. Table 2: Dimensions" },
    { id: "quote-cloud", label: "3. Quote Clouds" },
    { id: "video", label: "4. Showcase Talk" },
    { id: "companion", label: "5. Companion Work" },
    { id: "acknowledgments", label: "Acknowledgments" },
    { id: "bibtex", label: "Citation" },
  ] satisfies PaperSectionItem[],
  sponsors: [
    {
      name: "National Science Foundation",
      logoUrl: `${base}logos/nsf-logo.png`,
      logoAlt: "National Science Foundation logo",
      url: "https://www.nsf.gov/",
    },
    {
      name: "Peerbots",
      logoUrl: `${base}logos/peerbots-logo.png`,
      logoAlt: "Peerbots logo",
      url: "https://peerbots.org/",
    },
    {
      name: "Semio Community",
      logoUrl: `${base}logos/semio-community-logo.png`,
      logoAlt: "Semio Community logo",
      url: "https://semio.community/",
    },
  ] satisfies PaperAffiliation[],
  grants: [
    "NSF IIS-2235042 / 2235043",
    "Peerbots Research Fellowship",
    "Semio Community",
  ],
  bibtex: `@inproceedings{doyle2026analyzing,
  title     = {Analyzing Adoption Factors for Humanoid Robot Communication Features in Industry Contexts},
  author    = {Doyle, Dylan Thomas and Mead, Ross and Elbeleidy, Saad},
  booktitle = {Proceedings of the 2026 ACM Designing Interactive Systems Conference (DIS '26)},
  year      = {2026},
  month     = jun,
  address   = {Singapore, Singapore},
  publisher = {Association for Computing Machinery},
  pages     = {317--331},
  numpages  = {15},
  doi       = {10.1145/3800645.3812900}
}`,
  footerNote: "© 2026 Peerbots Research · ACM DIS '26",
};
