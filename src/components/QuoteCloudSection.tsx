import { useState } from "react";
import {
  LAYER_ORDER,
  LAYERS,
  QUOTE_CLOUDS,
  type LayerId,
  type QuoteItem,
} from "../data/framework";

const SIZE_CLASSES: Record<QuoteItem["size"], string> = {
  xl: "text-lg sm:text-xl font-extrabold tracking-tight px-5 py-3.5 max-w-[300px]",
  lg: "text-sm sm:text-base font-bold leading-snug px-4 py-3 max-w-[340px]",
  md: "text-xs sm:text-[13.5px] font-medium leading-relaxed px-4 py-2.5 max-w-[330px]",
  sm: "text-xs font-normal leading-relaxed px-3.5 py-2.5 max-w-[380px]",
};

export function QuoteCloudSection() {
  const [activeLayer, setActiveLayer] = useState<LayerId | "all">(
    "Interaction",
  );

  const visibleQuotes =
    activeLayer === "all"
      ? QUOTE_CLOUDS
      : QUOTE_CLOUDS.filter((q) => q.layer === activeLayer);

  const counts: Record<LayerId | "all", number> = {
    Interaction: QUOTE_CLOUDS.filter((q) => q.layer === "Interaction").length,
    Organizational: QUOTE_CLOUDS.filter((q) => q.layer === "Organizational")
      .length,
    Narrative: QUOTE_CLOUDS.filter((q) => q.layer === "Narrative").length,
    all: QUOTE_CLOUDS.length,
  };

  return (
    <section id="quote-cloud" className="space-y-5">
      <div className="mx-auto max-w-3xl space-y-3 text-sm sm:text-base leading-7 text-slate-700">
        <h2 className="m-0 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          3. Voices from Industry: Quote Clouds by Layer
        </h2>
        <p className="m-0">
          Every quote below is taken verbatim from our interviews with 12
          humanoid robotics decision-makers (Section 4.2), grouped by alignment
          layer. To protect participant anonymity in a small industry, quotes
          are intentionally presented without participant IDs or job titles.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div
            className="inline-flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Quote cloud categories"
          >
            {([...LAYER_ORDER, "all"] as const).map((tab) => {
              const isSelected = activeLayer === tab;
              const colorCls =
                tab === "all"
                  ? isSelected
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
                  : isSelected
                    ? LAYERS[tab].activeTabClass
                    : LAYERS[tab].idleTabClass;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveLayer(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer border transition-colors ${colorCls}`}
                >
                  {tab === "all"
                    ? `All Layers (${counts.all})`
                    : `${tab} Layer (${counts[tab]})`}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-slate-500">
            De-identified verbatim quotes · Section 4.2
          </span>
        </div>

        <div className="py-2 flex flex-wrap justify-center items-center gap-3 sm:gap-3.5">
          {visibleQuotes.map((q, idx) => {
            const theme = LAYERS[q.layer];
            return (
              <blockquote
                key={`${q.layer}-${idx}`}
                className={`m-0 rounded-2xl border transition-all duration-150 shadow-2xs hover:shadow-sm ${theme.cardClass} ${SIZE_CLASSES[q.size]}`}
              >
                <p className="m-0">{q.text}</p>
                <footer
                  className={`mt-1.5 flex items-center justify-between gap-2 text-[11px] font-semibold opacity-80 ${theme.tagClass}`}
                >
                  <span>{q.dimension}</span>
                  {activeLayer === "all" && (
                    <span className="uppercase tracking-wider text-[10px]">
                      {q.layer}
                    </span>
                  )}
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
