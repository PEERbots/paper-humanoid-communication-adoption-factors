import { MDXProvider } from "@mdx-js/react";
import {
  BibTeXCitation,
  PaperHeader,
  PaperLayout,
} from "@peerbots/core/papers";
import PaperContent from "./content/paper.mdx";
import { PAPER_CONFIG } from "./paper.config";

export default function App() {
  return (
    <PaperLayout
      sections={PAPER_CONFIG.sections}
      header={
        <PaperHeader
          venue={PAPER_CONFIG.venue}
          title={PAPER_CONFIG.title}
          authors={PAPER_CONFIG.authors}
          affiliations={PAPER_CONFIG.affiliations}
          correspondingNote={PAPER_CONFIG.correspondingNote}
          links={PAPER_CONFIG.links}
          backLink={{
            label: "All Peerbots Publications",
            href: "https://peerbots.org/research/publications",
          }}
        />
      }
      footer={<span>{PAPER_CONFIG.footerNote}</span>}
    >
      <article className="paper-prose space-y-14">
        <MDXProvider>
          <PaperContent />
        </MDXProvider>
      </article>

      <BibTeXCitation bibtex={PAPER_CONFIG.bibtex} />
    </PaperLayout>
  );
}
