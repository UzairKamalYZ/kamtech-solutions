import { projects } from "./projects";
import { certifications } from "./skills";

/**
 * The KamTech network: every discipline is a line, every project a station.
 * A project sits on a line when its `stack` in projects.ts contains that discipline.
 */
export type LineId = "java" | "data" | "cloud" | "web";

export const lines: { id: LineId; name: string; color: string }[] = [
  { id: "web", name: "Web interfaces", color: "var(--line-web)" },
  { id: "java", name: "Enterprise Java", color: "var(--line-java)" },
  { id: "cloud", name: "Cloud & DevOps", color: "var(--line-cloud)" },
  { id: "data", name: "Data & AI", color: "var(--line-data)" },
];

export type Station = {
  id: string;
  label: string;
  /** Position along the map (time), and an override for the vertical phone map. */
  slot: number;
  phoneSlot?: number;
  /** Track number occupied by each line that calls here. */
  tracks: Partial<Record<LineId, number>>;
  labelSide: "above" | "below";
  title: string;
  place: string;
  period: string;
  summary: string;
  kind: "project" | "training";
};

const project = (
  slug: string,
  label: string,
  slot: number,
  tracks: Station["tracks"],
  labelSide: Station["labelSide"],
): Station => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project on the network map: ${slug}`);
  return {
    id: slug,
    label,
    slot,
    tracks,
    labelSide,
    title: p.name,
    place: p.client,
    period: p.period,
    summary: p.summary,
    kind: "project",
  };
};

const training = (
  index: number,
  label: string,
  slot: number,
  phoneSlot: number,
  tracks: Station["tracks"],
  labelSide: Station["labelSide"],
): Station => {
  const c = certifications[index];
  return {
    id: `training-${index}`,
    label,
    slot,
    phoneSlot,
    tracks,
    labelSide,
    title: c.name,
    place: c.issuer,
    period: c.period,
    summary: "Training that keeps this line running to the present day.",
    kind: "training",
  };
};

export const stations: Station[] = [
  project("rts-pakistan-railways", "Railway Tracking", 0, { web: 5, java: 6 }, "below"),
  project("sanmar-design-center", "SanMar", 1, { web: 5, java: 6 }, "below"),
  project("intuira", "IntuiRA", 2, { java: 8, data: 9 }, "below"),
  project("sentiance", "Sentiance", 3, { java: 7, cloud: 8, data: 9 }, "below"),
  project("ansell-smartsheet", "Ansell", 4, { web: 4, java: 5, cloud: 6 }, "above"),
  project("isabel-6", "Isabel 6", 5, { web: 4, java: 5, cloud: 6 }, "above"),
  project("isabel-connect", "Isabel Connect", 6, { java: 7, cloud: 8 }, "below"),
  project("cctool", "CCTool", 7, { web: 2, java: 3 }, "above"),
  project("confidential-dgeac", "European Commission", 8, { java: 5 }, "below"),
  training(1, "CKA & CKAD", 7, 7.5, { cloud: 10 }, "below"),
  training(0, "AWS AI & ML Scholar", 8, 8.5, { data: 13 }, "below"),
];

/** A stop by station id, or a bare [slot, track] bend where the line passes without calling. */
export type Waypoint = string | [number, number];

export const routes: Record<LineId, Waypoint[]> = {
  web: [
    "rts-pakistan-railways",
    "sanmar-design-center",
    [2, 2],
    [3, 2],
    "ansell-smartsheet",
    "isabel-6",
    "cctool",
  ],
  java: [
    "rts-pakistan-railways",
    "sanmar-design-center",
    "intuira",
    "sentiance",
    "ansell-smartsheet",
    "isabel-6",
    "isabel-connect",
    "cctool",
  ],
  cloud: ["sentiance", "ansell-smartsheet", "isabel-6", "isabel-connect", "training-1"],
  data: ["intuira", "sentiance", [4, 13], "training-0"],
};

/** Drawn dashed: the engagement is running, its details are under NDA. */
export const confidentialRoute: Waypoint[] = ["cctool", "confidential-dgeac"];

export const linesOf = (slug: string): LineId[] => {
  const s = stations.find((x) => x.id === slug);
  return s ? lines.filter((l) => s.tracks[l.id] !== undefined).map((l) => l.id) : [];
};
