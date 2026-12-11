export type LayerId = "Interaction" | "Organizational" | "Narrative";

export interface LayerTheme {
  id: LayerId;
  sectorLabel: string;
  fills: [string, string, string]; // LOW (inner), MEDIUM (mid), HIGH (outer)
  hoverFill: string;
  stroke: string;
  accentBorder: string;
  badgeClass: string;
  rowHighlightClass: string;
  cardClass: string;
  tagClass: string;
  activeTabClass: string;
  idleTabClass: string;
}

export interface AlignmentDimension {
  id: string;
  layer: LayerId;
  figLabel: [string, string];
  dimension: string;
  higher: string;
  lower: string;
  centerDeg: number;
}

export interface QuoteItem {
  layer: LayerId;
  dimension: string;
  size: "xl" | "lg" | "md" | "sm";
  text: string;
}

export const LAYER_ORDER: LayerId[] = [
  "Interaction",
  "Organizational",
  "Narrative",
];

export const LAYERS: Record<LayerId, LayerTheme> = {
  Interaction: {
    id: "Interaction",
    sectorLabel: "INTERACTION",
    fills: ["#eff6ff", "#dbeafe", "#bfdbfe"],
    hoverFill: "#93c5fd",
    stroke: "#0284c7",
    accentBorder: "#0284c7",
    badgeClass: "bg-sky-100 text-sky-900",
    rowHighlightClass: "bg-sky-50/80",
    cardClass:
      "bg-sky-50/75 border-sky-200/90 hover:border-sky-400 hover:bg-sky-50 text-sky-950",
    tagClass: "text-sky-700",
    activeTabClass: "bg-sky-900 text-white border-sky-900",
    idleTabClass: "bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100",
  },
  Organizational: {
    id: "Organizational",
    sectorLabel: "ORGANIZATIONAL",
    fills: ["#fefce8", "#fef3c7", "#fde68a"],
    hoverFill: "#fcd34d",
    stroke: "#d97706",
    accentBorder: "#d97706",
    badgeClass: "bg-amber-100 text-amber-900",
    rowHighlightClass: "bg-amber-50/80",
    cardClass:
      "bg-amber-50/75 border-amber-200/90 hover:border-amber-400 hover:bg-amber-50 text-amber-950",
    tagClass: "text-amber-800",
    activeTabClass: "bg-amber-800 text-white border-amber-800",
    idleTabClass:
      "bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100",
  },
  Narrative: {
    id: "Narrative",
    sectorLabel: "NARRATIVE",
    fills: ["#faf5ff", "#f3e8ff", "#e9d5ff"],
    hoverFill: "#d8b4fe",
    stroke: "#7e22ce",
    accentBorder: "#7e22ce",
    badgeClass: "bg-purple-100 text-purple-900",
    rowHighlightClass: "bg-purple-50/80",
    cardClass:
      "bg-purple-50/75 border-purple-200/90 hover:border-purple-400 hover:bg-purple-50 text-purple-950",
    tagClass: "text-purple-800",
    activeTabClass: "bg-purple-900 text-white border-purple-900",
    idleTabClass:
      "bg-purple-50 text-purple-900 border-purple-200 hover:bg-purple-100",
  },
};

/** Verbatim Table 2 rows & Figure 1 radial positions from ACM DIS '26 (pp. 9–10). */
export const ALIGNMENT_DIMENSIONS: AlignmentDimension[] = [
  {
    id: "contextual",
    layer: "Interaction",
    figLabel: ["Context", "Alignment"],
    dimension: "Contextual Alignment",
    higher:
      "Aligns with task, environment, and users; improves usability or access in context.",
    lower: "Feels mismatched, unnecessary, or distracting in context.",
    centerDeg: 0,
  },
  {
    id: "relational",
    layer: "Interaction",
    figLabel: ["Relational", "Alignment"],
    dimension: "Relational Alignment",
    higher:
      "Supports the intended social role (e.g., peer, companion), building trust, rapport, or engagement.",
    lower: "Overstates social capacity or is unnecessary for task-focused use.",
    centerDeg: 40,
  },
  {
    id: "reliability",
    layer: "Interaction",
    figLabel: ["Reliability", "Alignment"],
    dimension: "Interaction Reliability",
    higher:
      "Makes behavior legible, predictable, and dependable in real-world use.",
    lower: "Is fragile, inconsistent, or obscures system behavior.",
    centerDeg: 80,
  },
  {
    id: "strategic",
    layer: "Organizational",
    figLabel: ["Strategic", "Alignment"],
    dimension: "Strategic Alignment",
    higher: "Advances ROI, market fit, or efficiency.",
    lower: "Adds cost or complexity without clear business value.",
    centerDeg: 120,
  },
  {
    id: "stakeholder",
    layer: "Organizational",
    figLabel: ["Stakeholder", "Alignment"],
    dimension: "Stakeholder Alignment",
    higher: "Aligns priorities across teams and leadership.",
    lower: "Triggers disagreement, unclear ownership, or misalignment.",
    centerDeg: 160,
  },
  {
    id: "operational",
    layer: "Organizational",
    figLabel: ["Operational", "Alignment"],
    dimension: "Operational Alignment",
    higher: "Fits existing workflows, infrastructure, and maintenance practices.",
    lower: "Disrupts workflows or requires unrealistic organizational change.",
    centerDeg: 200,
  },
  {
    id: "reputational",
    layer: "Narrative",
    figLabel: ["Reputational", "Alignment"],
    dimension: "Reputational Alignment",
    higher: "Supports approachability, credibility, and brand trust.",
    lower: "Risks backlash, ridicule, or misinterpretation.",
    centerDeg: 240,
  },
  {
    id: "cultural",
    layer: "Narrative",
    figLabel: ["Cultural", "Alignment"],
    dimension: "Cultural Alignment",
    higher:
      "Aligns with cultural narratives or expectations of robots, assistance, or collaboration.",
    lower: "Evokes dystopian, uncanny, or threatening narratives.",
    centerDeg: 280,
  },
  {
    id: "ethical",
    layer: "Narrative",
    figLabel: ["Ethical", "Alignment"],
    dimension: "Ethical Alignment",
    higher: "Preserves clear human–machine boundaries and user autonomy.",
    lower: "Raises concerns about manipulation, deception, or vulnerability.",
    centerDeg: 320,
  },
];

/**
 * De-identified verbatim quotes from Section 4.2 of the DIS '26 paper,
 * grouped by alignment layer without participant IDs or job titles.
 */
export const QUOTE_CLOUDS: QuoteItem[] = [
  // Interaction Layer (11)
  {
    layer: "Interaction",
    dimension: "Interaction Reliability",
    size: "lg",
    text: "“predictability, legibility… [users] just need to know what the hell it’s going to do.”",
  },
  {
    layer: "Interaction",
    dimension: "Contextual Alignment",
    size: "md",
    text: "“They’re not going to hear the sound… so first and foremost lights and a screen… and only later sounds.”",
  },
  {
    layer: "Interaction",
    dimension: "Relational Alignment",
    size: "lg",
    text: "“There’s a bunch of expectation setting and signaling that needs to be clear, quickly understandable.”",
  },
  {
    layer: "Interaction",
    dimension: "Interaction Reliability",
    size: "md",
    text: "“If we do our jobs right, no one will thank us because it’s just seamless interaction… but if you don’t do it, people will notice.”",
  },
  {
    layer: "Interaction",
    dimension: "Relational Alignment",
    size: "md",
    text: "“We decided we wanted to give it a strong sense of agency for psychological motivation purposes… as a peer that’s doing it with you, a buddy… versus a tool”",
  },
  {
    layer: "Interaction",
    dimension: "Contextual Alignment",
    size: "sm",
    text: "“We started with a greeter robot at the children’s hospital, where… we also wanted to provide useful information to parents… the registration desk is at a weird location… there are signs, there are screens, but people still can’t find [it].”",
  },
  {
    layer: "Interaction",
    dimension: "Interaction Reliability",
    size: "md",
    text: "“LLMs have solved some of it, but… it doesn’t understand who is talking to it, who it should address.”",
  },
  {
    layer: "Interaction",
    dimension: "Relational Alignment",
    size: "md",
    text: "“…the robot and child act as a pair… by doing so, we improve the trust and the friendship, but we also improve the learning outcomes.”",
  },
  {
    layer: "Interaction",
    dimension: "Contextual Alignment",
    size: "sm",
    text: "“Some kids or end-users respond better to visual hints or to alternative channels, so [our team] was willing to add modalities such as text displays, graphics, or signals to ensure no one was left behind.”",
  },
  {
    layer: "Interaction",
    dimension: "Interaction Reliability",
    size: "md",
    text: "“It gets tangled in cords, it gets stuck, it runs out of battery… that’s okay. But if a nurse is expecting medication… that’s not at all acceptable.”",
  },
  {
    layer: "Interaction",
    dimension: "Contextual Alignment",
    size: "md",
    text: "“…different use cases require different personas that make sense for that use case – different ages… maybe gender and so on.”",
  },

  // Organizational Layer (5)
  {
    layer: "Organizational",
    dimension: "Strategic Alignment",
    size: "lg",
    text: "“as a company, you need to continue to exist… you need to raise money… that’s the first hurdle.”",
  },
  {
    layer: "Organizational",
    dimension: "Strategic Alignment",
    size: "md",
    text: "“They made it way too expensive. If they’d cut the BOM in half, I think they could have scaled that and changed lives.”",
  },
  {
    layer: "Organizational",
    dimension: "Stakeholder Alignment",
    size: "md",
    text: "“The engineers weren’t exactly sure what would be the most effective… so they did kind of like an over-engineered solution… seven fingers… and I said that’s completely unacceptable.”",
  },
  {
    layer: "Organizational",
    dimension: "Strategic Alignment",
    size: "md",
    text: "“There was a shortage of labor… people don’t want to do [menial moving tasks]… so they need to move stuff [with robots].”",
  },
  {
    layer: "Organizational",
    dimension: "Operational Alignment",
    size: "sm",
    text: "“No, you do not need a humanoid form factor. You need like a stamping machine… that just does the same thing a thousand times an hour… Humanoid form factors only really make sense when there’s a great variety of tasks [to do].”",
  },

  // Narrative Layer (9)
  {
    layer: "Narrative",
    dimension: "Reputational Alignment",
    size: "xl",
    text: "“Reddit will have a field day”",
  },
  {
    layer: "Narrative",
    dimension: "Ethical Alignment",
    size: "lg",
    text: "“human-like features and… signals, but not… let people mistake it for a human.”",
  },
  {
    layer: "Narrative",
    dimension: "Cultural Alignment",
    size: "md",
    text: "“If we have a hyper realistic face… with many populations that can be kind of threatening, disconcerting – kind of fall into that zombie land and uncanny valley.”",
  },
  {
    layer: "Narrative",
    dimension: "Cultural Alignment",
    size: "md",
    text: "“There needs to be some focal point of interaction. It doesn’t have to look like a human head, but you kind of need to know where to look and… which part to talk to.”",
  },
  {
    layer: "Narrative",
    dimension: "Cultural Alignment",
    size: "sm",
    text: "“We happily stay away from trying to look like people. We… don’t have rubber faces… because there’s a whole set of additional issues there. Yeah, no, our robots are robots… That’s what they are.”",
  },
  {
    layer: "Narrative",
    dimension: "Ethical Alignment",
    size: "md",
    text: "“…no longer understands that you’re talking to a robot, [and] thinks you’re talking to a human, that would raise ethical concerns.”",
  },
  {
    layer: "Narrative",
    dimension: "Cultural Alignment",
    size: "sm",
    text: "“I’m not sure that the robots that are there right now are the ones that are actually going to get adopted because there’s a lot of concern about job security for good reason. And when you make a robot that looks just like a person, guess what? It’s threatening.”",
  },
  {
    layer: "Narrative",
    dimension: "Cultural Alignment",
    size: "md",
    text: "“abstracted humanoid – [an] upper torso humanoid. We wanted to retain some of the most valuable features of social robotics but not have an entirely humanoid robot.”",
  },
  {
    layer: "Narrative",
    dimension: "Cultural Alignment",
    size: "sm",
    text: "“I think China’s gonna really have some difficulties [with the adoption of humanoid robots in the West]… Chinese robots will not make it into our homes. People will push back… and realize that’s dangerous.”",
  },
];
