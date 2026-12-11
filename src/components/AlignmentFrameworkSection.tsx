import { Fragment, useMemo, useState } from "react";
import { FigureCard } from "@peerbots/core/papers";
import {
  ALIGNMENT_DIMENSIONS,
  LAYER_ORDER,
  LAYERS,
  type LayerId,
} from "../data/framework";

const CX = 320;
const CY = 274;
const R_OUTER = 198;
const R_MID = 132;
const R_INNER = 66;
const R_LABEL = 228;

function polar(r: number, degFromTop: number) {
  const rad = ((degFromTop - 90) * Math.PI) / 180;
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
}

function annularSectorPath(
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number,
): string {
  const p1 = polar(rOut, startDeg);
  const p2 = polar(rOut, endDeg);
  const p3 = polar(rIn, endDeg);
  const p4 = polar(rIn, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  if (rIn === 0) {
    return `M ${CX} ${CY} L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${rOut} ${rOut} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} Z`;
  }
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOut} ${rOut} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rIn} ${rIn} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

const SECTOR_TITLES = [
  { name: "INTERACTION", deg: 58, r: 96, color: "#0c4a6e" },
  { name: "ORGANIZATIONAL", deg: 175, r: 96, color: "#78350f" },
  { name: "NARRATIVE", deg: 274, r: 96, color: "#581c87" },
] as const;

const RING_LABELS = [
  { r: R_INNER - 22, text: "LOW" },
  { r: (R_INNER + R_MID) / 2, text: "MEDIUM" },
  { r: (R_MID + R_OUTER) / 2 + 4, text: "HIGH" },
] as const;

export function AlignmentFrameworkSection() {
  const [layerFilter, setLayerFilter] = useState<"all" | LayerId>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const activeId = hoveredId ?? pinnedId;
  const activeDim = useMemo(
    () => ALIGNMENT_DIMENSIONS.find((d) => d.id === activeId) ?? null,
    [activeId],
  );
  const pinnedDim = useMemo(
    () => ALIGNMENT_DIMENSIONS.find((d) => d.id === pinnedId) ?? null,
    [pinnedId],
  );

  const handleFilterChange = (next: "all" | LayerId) => {
    setLayerFilter(next);
    if (pinnedDim && next !== "all" && pinnedDim.layer !== next) {
      setPinnedId(null);
    }
  };

  return (
    <div className="space-y-14">
      {/* Section 1: Interactive Figure 1 */}
      <section id="framework" className="space-y-5">
        <div className="mx-auto max-w-3xl space-y-3 text-sm sm:text-base leading-7 text-slate-700">
          <h2 className="m-0 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
            1. Dimensions of Alignment Framework
          </h2>
          <p className="m-0">
            Rather than treating individual communication modalities as isolated
            affordances or constraints, our conceptual framework delineates{" "}
            <strong>nine dimensions of alignment</strong> organized into three
            layers: the <strong>Interaction Layer</strong> (end-user fit, social
            role, and reliability), the <strong>Organizational Layer</strong>{" "}
            (ROI, stakeholder buy-in, and workflows), and the{" "}
            <strong>Narrative Layer</strong> (reputation, cultural stories, and
            ethics). Each dimension represents a sliding scale from{" "}
            <strong>Low</strong> (constrains adoption) to <strong>High</strong>{" "}
            (increases likelihood of adoption).
          </p>
        </div>

        <FigureCard
          figureNumber="Figure 1"
          title="Social Robot Modality Alignment Framework"
          caption="A visualized version of Table 2, describing the dimensions of adoption across interaction, organizational, and narrative layers. Concentric rings represent sliding alignment levels from Low (center) to High (outer edge)."
          controls={
            <div
              className="inline-flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter framework by layer"
            >
              {(["all", ...LAYER_ORDER] as const).map((layer) => {
                const isSelected = layerFilter === layer;
                const baseCls =
                  "rounded-full px-3 py-1 text-xs font-semibold cursor-pointer border transition-colors";
                const colorCls =
                  layer === "all"
                    ? isSelected
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
                    : isSelected
                      ? LAYERS[layer].activeTabClass
                      : LAYERS[layer].idleTabClass;
                return (
                  <button
                    key={layer}
                    type="button"
                    onClick={() => handleFilterChange(layer)}
                    aria-pressed={isSelected}
                    className={`${baseCls} ${colorCls}`}
                  >
                    {layer === "all" ? "All Layers (9)" : layer}
                  </button>
                );
              })}
            </div>
          }
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Hover or focus any wedge to inspect its Table 2 alignment scale
                · Click a wedge to pin and highlight its row in Table 2.
              </span>
              {pinnedDim && (
                <button
                  type="button"
                  onClick={() => setPinnedId(null)}
                  className="font-semibold text-teal-800 hover:underline bg-transparent border-0 p-0 cursor-pointer text-xs"
                >
                  Pinned: {pinnedDim.dimension} (click to unpin)
                </button>
              )}
            </div>

            {/* Two-column non-overlapping layout */}
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_310px] items-center gap-6 select-none">
              <div className="w-full max-w-[540px] mx-auto">
                <svg
                  viewBox="0 0 640 540"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Interactive circular diagram of the Social Robot Modality Alignment Framework with three layers (Interaction, Organizational, Narrative), three concentric rings (Low, Medium, High), and nine alignment dimensions."
                >
                  {ALIGNMENT_DIMENSIONS.map((d) => {
                    const layerCfg = LAYERS[d.layer];
                    const start = d.centerDeg - 20;
                    const end = d.centerDeg + 20;
                    const matchesFilter =
                      layerFilter === "all" || d.layer === layerFilter;
                    const isHighlighted = activeId === d.id;
                    const isDimmed =
                      !matchesFilter || (activeId !== null && !isHighlighted);

                    const labelR = d.centerDeg === 0 ? R_OUTER + 24 : R_LABEL;
                    const lp = polar(labelR, d.centerDeg);
                    let anchor: "start" | "middle" | "end" = "middle";
                    if (d.centerDeg > 15 && d.centerDeg < 165) anchor = "start";
                    else if (d.centerDeg > 195 && d.centerDeg < 345)
                      anchor = "end";
                    const nudgeX =
                      anchor === "start" ? -10 : anchor === "end" ? 10 : 0;

                    return (
                      <g
                        key={d.id}
                        tabIndex={0}
                        role="button"
                        aria-label={`${d.dimension} (${d.layer} layer). Higher alignment: ${d.higher} Lower alignment: ${d.lower}`}
                        aria-pressed={pinnedId === d.id}
                        className="cursor-pointer outline-none transition-opacity duration-150"
                        style={{ opacity: isDimmed ? 0.35 : 1 }}
                        onMouseEnter={() => setHoveredId(d.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onFocus={() => setHoveredId(d.id)}
                        onBlur={() => setHoveredId(null)}
                        onClick={() =>
                          setPinnedId((prev) => (prev === d.id ? null : d.id))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setPinnedId((prev) =>
                              prev === d.id ? null : d.id,
                            );
                          } else if (e.key === "Escape") {
                            setPinnedId(null);
                            setHoveredId(null);
                          }
                        }}
                      >
                        <path
                          d={annularSectorPath(0, R_INNER, start, end)}
                          fill={layerCfg.fills[0]}
                          stroke="#ffffff"
                          strokeWidth={1}
                        />
                        <path
                          d={annularSectorPath(R_INNER, R_MID, start, end)}
                          fill={layerCfg.fills[1]}
                          stroke="#ffffff"
                          strokeWidth={1}
                        />
                        <path
                          d={annularSectorPath(R_MID, R_OUTER, start, end)}
                          fill={layerCfg.fills[2]}
                          stroke="#ffffff"
                          strokeWidth={1}
                        />
                        <path
                          d={annularSectorPath(0, R_OUTER, start, end)}
                          fill={isHighlighted ? layerCfg.hoverFill : "transparent"}
                          fillOpacity={isHighlighted ? 0.28 : 0}
                          stroke={isHighlighted ? layerCfg.stroke : "transparent"}
                          strokeWidth={isHighlighted ? 2.5 : 2}
                        />
                        <text
                          x={(lp.x + nudgeX).toFixed(1)}
                          y={(lp.y - 4).toFixed(1)}
                          textAnchor={anchor}
                          fontSize={11.5}
                          fontWeight={isHighlighted ? 800 : 600}
                          fill={isHighlighted ? "#0f172a" : "#1e293b"}
                          fontFamily="system-ui, -apple-system, sans-serif"
                        >
                          <tspan x={(lp.x + nudgeX).toFixed(1)} dy="0">
                            {d.figLabel[0]}
                          </tspan>
                          <tspan x={(lp.x + nudgeX).toFixed(1)} dy="14">
                            {d.figLabel[1]}
                          </tspan>
                        </text>
                      </g>
                    );
                  })}

                  {/* Concentric rings */}
                  {[R_INNER, R_MID].map((r) => (
                    <circle
                      key={r}
                      cx={CX}
                      cy={CY}
                      r={r}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth={0.9}
                      strokeDasharray="3 3"
                      pointerEvents="none"
                    />
                  ))}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={R_OUTER}
                    fill="none"
                    stroke="#334155"
                    strokeWidth={1.6}
                    pointerEvents="none"
                  />

                  {/* Layer dividers */}
                  {[-20, 100, 220].map((deg) => {
                    const p = polar(R_OUTER, deg);
                    return (
                      <line
                        key={deg}
                        x1={CX}
                        y1={CY}
                        x2={p.x.toFixed(2)}
                        y2={p.y.toFixed(2)}
                        stroke="#64748b"
                        strokeWidth={1.3}
                        pointerEvents="none"
                      />
                    );
                  })}

                  {/* Ring scale labels */}
                  {RING_LABELS.map((lvl) => {
                    const p = polar(lvl.r, 0);
                    return (
                      <text
                        key={lvl.text}
                        x={p.x.toFixed(1)}
                        y={(p.y + 3).toFixed(1)}
                        textAnchor="middle"
                        fontSize={9.5}
                        fontWeight={700}
                        letterSpacing="0.06em"
                        fill="#475569"
                        pointerEvents="none"
                        fontFamily="system-ui, -apple-system, sans-serif"
                      >
                        {lvl.text}
                      </text>
                    );
                  })}

                  {/* Sector labels */}
                  {SECTOR_TITLES.map((sp) => {
                    const p = polar(sp.r, sp.deg);
                    return (
                      <text
                        key={sp.name}
                        x={p.x.toFixed(1)}
                        y={p.y.toFixed(1)}
                        textAnchor="middle"
                        fontSize={10.5}
                        fontWeight={800}
                        letterSpacing="0.05em"
                        fill={sp.color}
                        pointerEvents="none"
                        fontFamily="system-ui, -apple-system, sans-serif"
                      >
                        {sp.name}
                      </text>
                    );
                  })}
                </svg>
              </div>

              {/* Docked Non-Overlapping Table 2 Inspector */}
              <div
                role="region"
                aria-live="polite"
                aria-label="Selected alignment dimension details from Table 2"
                className={`w-full rounded-xl border p-4 sm:p-5 transition-colors ${
                  activeDim
                    ? "bg-white shadow-sm"
                    : "border-slate-200 bg-slate-50/70"
                }`}
                style={{
                  borderColor: activeDim
                    ? LAYERS[activeDim.layer].accentBorder
                    : undefined,
                }}
              >
                {!activeDim ? (
                  <div className="space-y-3 text-xs leading-relaxed text-slate-600">
                    <div className="font-bold uppercase tracking-wider text-slate-400">
                      Table 2 Inspector
                    </div>
                    <p className="m-0 text-sm font-semibold text-slate-800">
                      Hover or click any wedge in Figure 1 to inspect its Table
                      2 alignment scale.
                    </p>
                    <p className="m-0">
                      Each dimension forms a sliding scale from the inner ring (
                      <strong>Low</strong> — constrains adoption) to the outer
                      ring (<strong>High</strong> — increases likelihood of
                      adoption).
                    </p>
                    <div className="pt-2 space-y-1.5 border-t border-slate-200/80">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-xs bg-sky-300 border border-sky-500" />
                        <span className="font-semibold text-slate-700">
                          Interaction Layer
                        </span>{" "}
                        (3 dimensions)
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-xs bg-amber-300 border border-amber-500" />
                        <span className="font-semibold text-slate-700">
                          Organizational Layer
                        </span>{" "}
                        (3 dimensions)
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-xs bg-purple-300 border border-purple-500" />
                        <span className="font-semibold text-slate-700">
                          Narrative Layer
                        </span>{" "}
                        (3 dimensions)
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${LAYERS[activeDim.layer].badgeClass}`}
                        >
                          {activeDim.layer} Layer
                        </span>
                        <h3 className="m-0 mt-1.5 text-base font-extrabold text-slate-900">
                          {activeDim.dimension}
                        </h3>
                      </div>
                      {pinnedId && (
                        <button
                          type="button"
                          onClick={() => setPinnedId(null)}
                          className="rounded-md px-1.5 py-0.5 text-xs font-semibold text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer border-0 bg-transparent"
                          aria-label="Unpin dimension"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
                      <div className="rounded-lg border border-emerald-200/90 bg-emerald-50/80 px-3 py-2.5">
                        <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                          <span
                            className="inline-block h-2 w-2 rounded-full bg-emerald-600"
                            aria-hidden="true"
                          />
                          Higher Alignment{" "}
                          <span className="font-normal text-emerald-800/80">
                            (outer ring)
                          </span>
                        </div>
                        <p className="m-0 mt-1 text-slate-800">
                          {activeDim.higher}
                        </p>
                      </div>

                      <div className="rounded-lg border border-rose-200/90 bg-rose-50/80 px-3 py-2.5">
                        <div className="font-bold text-rose-900 flex items-center gap-1.5">
                          <span
                            className="inline-block h-2 w-2 rounded-full bg-rose-500"
                            aria-hidden="true"
                          />
                          Lower Alignment{" "}
                          <span className="font-normal text-rose-800/80">
                            (inner ring)
                          </span>
                        </div>
                        <p className="m-0 mt-1 text-slate-800">
                          {activeDim.lower}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </FigureCard>
      </section>

      {/* Section 2: Full Verbatim Table 2 */}
      <section id="table-2" className="space-y-5">
        <div className="mx-auto max-w-3xl space-y-3 text-sm sm:text-base leading-7 text-slate-700">
          <h2 className="m-0 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
            2. Table 2: Alignment Dimensions Across Layers
          </h2>
          <p className="m-0">
            Below is the full specification of all nine dimensions from Table 2
            of the paper. Hovering or clicking any row synchronizes with its
            corresponding wedge in{" "}
            <a
              href="#framework"
              className="font-semibold text-teal-800 hover:underline"
            >
              Figure 1
            </a>{" "}
            above.
          </p>
        </div>

        <FigureCard
          figureNumber="Table 2"
          title="Dimensions of Adoption Across Interaction, Organizational, and Narrative Layers"
          caption="Dimensions of adoption across interaction, organizational, and narrative layers. Each dimension represents a sliding scale: higher alignment increases the likelihood of adoption, while lower alignment constrains it."
        >
          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-slate-900 text-xs font-bold uppercase tracking-wider text-slate-700">
                  <th className="py-2.5 pr-4 w-[130px]">Layer</th>
                  <th className="py-2.5 pr-4 w-[185px]">Dimension</th>
                  <th className="py-2.5 pr-4">Higher Alignment</th>
                  <th className="py-2.5">Lower Alignment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {LAYER_ORDER.filter(
                  (l) => layerFilter === "all" || layerFilter === l,
                ).map((layerName, groupIdx) => {
                  const dims = ALIGNMENT_DIMENSIONS.filter(
                    (d) => d.layer === layerName,
                  );
                  const layerCfg = LAYERS[layerName];

                  return (
                    <Fragment key={layerName}>
                      {dims.map((d, idx) => {
                        const isHighlighted = activeId === d.id;
                        return (
                          <tr
                            key={d.id}
                            onMouseEnter={() => setHoveredId(d.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() =>
                              setPinnedId((prev) =>
                                prev === d.id ? null : d.id,
                              )
                            }
                            className={`transition-colors cursor-pointer ${
                              idx === 0 && groupIdx > 0
                                ? "border-t-2 border-slate-300"
                                : ""
                            } ${
                              isHighlighted
                                ? layerCfg.rowHighlightClass
                                : "hover:bg-slate-50"
                            }`}
                          >
                            {idx === 0 && (
                              <td
                                rowSpan={dims.length}
                                className="py-3 pr-4 align-top font-bold text-slate-900"
                              >
                                <span
                                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${layerCfg.badgeClass}`}
                                >
                                  {layerName}
                                </span>
                              </td>
                            )}
                            <td className="py-3 pr-4 align-top font-bold text-slate-900">
                              {d.dimension}
                            </td>
                            <td className="py-3 pr-4 align-top text-slate-700 leading-relaxed">
                              {d.higher}
                            </td>
                            <td className="py-3 align-top text-slate-700 leading-relaxed">
                              {d.lower}
                            </td>
                          </tr>
                        );
                      })}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </FigureCard>
      </section>
    </div>
  );
}
