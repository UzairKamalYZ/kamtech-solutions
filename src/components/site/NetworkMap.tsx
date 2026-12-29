import { Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useState } from "react";
import {
  confidentialRoute,
  lines,
  routes,
  stations,
  type LineId,
  type Station,
  type Waypoint,
} from "@/data/network";

type Pt = [number, number];
type Layout = "wide" | "phone";

const GEO = {
  wide: { step: 132, start: 80, track: 22, offset: 14, width: 1240, height: 352 },
  phone: { step: 82, start: 30, track: 14, offset: -12, width: 350, height: 760 },
} as const;

/** Time runs left-to-right on wide screens and top-to-bottom on phones. */
function place(layout: Layout, slot: number, track: number): Pt {
  const g = GEO[layout];
  const along = g.start + slot * g.step;
  const across = g.offset + track * g.track;
  return layout === "wide" ? [along, across] : [across, along];
}

const slotOf = (s: Station, layout: Layout) =>
  layout === "phone" ? (s.phoneSlot ?? s.slot) : s.slot;

/** Octilinear routing: straight, 45° and straight again, with softened corners. */
function routePath(layout: Layout, line: LineId, waypoints: Waypoint[]): string {
  const g = GEO[layout];
  const stops = waypoints.map((w): Pt => {
    if (typeof w !== "string") return w;
    const s = stations.find((x) => x.id === w)!;
    return [slotOf(s, layout), s.tracks[line]!];
  });

  const pts: Pt[] = [place(layout, ...stops[0])];
  for (let i = 1; i < stops.length; i++) {
    const [s0, t0] = stops[i - 1];
    const [s1, t1] = stops[i];
    const diagonal = (Math.abs(t1 - t0) * g.track) / g.step;
    if (diagonal) {
      const lead = (s1 - s0 - diagonal) / 2;
      pts.push(place(layout, s0 + lead, t0), place(layout, s1 - lead, t1));
    }
    pts.push(place(layout, s1, t1));
  }

  let d = `M${pts[0].join(" ")}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const towards = ([x, y]: Pt, [tx, ty]: Pt): Pt => {
      const len = Math.hypot(tx - x, ty - y) || 1;
      const r = Math.min(12, len / 2);
      return [x + ((tx - x) / len) * r, y + ((ty - y) / len) * r];
    };
    d += `L${towards(pts[i], pts[i - 1]).join(" ")}Q${pts[i].join(" ")} ${towards(pts[i], pts[i + 1]).join(" ")}`;
  }
  return `${d}L${pts[pts.length - 1].join(" ")}`;
}

function StationMark({
  station: s,
  layout,
  selected,
  dimmed,
  onSelect,
}: {
  station: Station;
  layout: Layout;
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const tracks = Object.values(s.tracks);
  const slot = slotOf(s, layout);
  const [x0, y0] = place(layout, slot, Math.min(...tracks));
  const [x1, y1] = place(layout, slot, Math.max(...tracks));
  const r = s.kind === "training" ? 6 : layout === "wide" ? 10 : 8;
  const wide = layout === "wide";
  const labelX = wide ? x0 : 184;
  const labelY = wide ? (s.labelSide === "above" ? y0 - 34 : y1 + 30) : y0 - 2;

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${s.title}, ${s.place}, ${s.period}`}
      className="map-station"
      data-dimmed={dimmed || undefined}
      onClick={onSelect}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <rect
        x={wide ? x0 - 60 : 0}
        y={wide ? Math.min(y0 - 20, labelY - 14) : y0 - 20}
        width={wide ? 120 : 350}
        height={wide ? y1 - y0 + 66 : 40}
        fill="transparent"
      />
      {!wide && (
        <line x1={x1 + r} x2={177} y1={y0} y2={y0} className="stroke-border" strokeWidth={1.5} />
      )}
      <rect
        x={x0 - r}
        y={y0 - r}
        width={x1 - x0 + 2 * r}
        height={y1 - y0 + 2 * r}
        rx={r}
        className="map-stop"
        fill={selected ? "var(--foreground)" : "var(--background)"}
        stroke="var(--foreground)"
        strokeWidth={s.kind === "training" ? 2.5 : 3.5}
      />
      <text
        x={labelX}
        y={labelY}
        textAnchor={wide ? "middle" : "start"}
        className="map-label fill-foreground font-display"
        fontSize={14}
        fontWeight={600}
      >
        {s.label}
        <tspan
          x={labelX}
          dy={16}
          className="fill-muted-foreground font-sans"
          fontSize={12}
          fontWeight={500}
        >
          {s.period}
        </tspan>
      </text>
    </g>
  );
}

function MapDrawing({
  layout,
  active,
  selectedId,
  onSelect,
}: {
  layout: Layout;
  active: LineId | null;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const g = GEO[layout];
  return (
    <svg
      viewBox={`0 0 ${g.width} ${g.height}`}
      className={
        layout === "wide" ? "hidden w-full lg:block" : "mx-auto block w-full max-w-md lg:hidden"
      }
      role="group"
      aria-label="Map of KamTech projects. Each line is a discipline, each station a project."
    >
      {lines.map((l, i) => {
        const d = routePath(layout, l.id, routes[l.id]);
        return (
          <g key={l.id} className="map-line" data-dimmed={(active && active !== l.id) || undefined}>
            <path
              d={d}
              pathLength={1}
              className="map-track"
              style={{ stroke: l.color, animationDelay: `${i * 160}ms` }}
              strokeWidth={layout === "wide" ? 9 : 7}
            />
            <path
              d={d}
              pathLength={1000}
              className="map-train"
              style={{ animationDuration: `${16 + i * 5}s`, animationDelay: `${1.8 + i * 1.1}s` }}
              strokeWidth={layout === "wide" ? 3.5 : 3}
            />
          </g>
        );
      })}
      <path
        d={routePath(layout, "java", confidentialRoute)}
        className="map-line"
        data-dimmed={(active && active !== "java") || undefined}
        fill="none"
        stroke="var(--line-java)"
        strokeWidth={layout === "wide" ? 9 : 7}
        strokeDasharray="10 6"
      />
      {stations.map((s) => (
        <StationMark
          key={s.id}
          station={s}
          layout={layout}
          selected={s.id === selectedId}
          dimmed={!!active && s.tracks[active] === undefined}
          onSelect={() => onSelect(s.id)}
        />
      ))}
    </svg>
  );
}

export function NetworkMap() {
  const [active, setActive] = useState<LineId | null>(null);
  const [selectedId, setSelectedId] = useState("confidential-dgeac");
  const [paused, setPaused] = useState(false);
  const selected = stations.find((s) => s.id === selectedId)!;

  return (
    <div data-paused={paused || undefined} className="network-map">
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {lines.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={active === l.id}
            onClick={() => setActive(active === l.id ? null : l.id)}
            className="inline-flex min-h-10 items-center gap-2.5 rounded-md border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
          >
            <span className="h-2 w-5 rounded-full" style={{ background: l.color }} />
            {l.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex min-h-10 items-center gap-2 px-3 text-sm font-medium text-muted-foreground hover:text-foreground motion-reduce:hidden"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {paused ? "Run trains" : "Stop trains"}
        </button>
      </div>

      {(["wide", "phone"] as const).map((layout) => (
        <MapDrawing
          key={layout}
          layout={layout}
          active={active}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      ))}

      <div className="mt-8 grid gap-x-10 gap-y-3 border-t-2 border-foreground pt-5 md:min-h-32 md:grid-cols-[1fr_2fr_auto]">
        <div>
          <p className="font-display text-xl font-semibold">{selected.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {selected.place}, {selected.period}
          </p>
        </div>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">{selected.summary}</p>
        <Link
          to={selected.kind === "project" ? "/projects" : "/skills"}
          hash={selected.kind === "project" ? selected.id : "training"}
          className="inline-flex items-center gap-2 self-start py-1 text-sm font-semibold text-primary hover:underline"
        >
          {selected.kind === "project" ? "View project" : "View training"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
