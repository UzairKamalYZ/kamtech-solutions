import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Brussels",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Station clock showing the current time in Brussels. Set after mount so SSR markup stays stable. */
export function StationClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const update = () => setTime(format.format(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const [h, m] = (time ?? "10:09").split(":").map(Number);
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="-50 -50 100 100" className="h-32 w-32 shrink-0" aria-hidden>
        <circle r={47} fill="var(--card)" stroke="var(--foreground)" strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            y1={-40}
            y2={i % 3 ? -35 : -30}
            transform={`rotate(${i * 30})`}
            stroke="var(--foreground)"
            strokeWidth={i % 3 ? 2 : 4}
          />
        ))}
        <g stroke="var(--foreground)" strokeLinecap="round" opacity={time ? 1 : 0}>
          <line y1={5} y2={-22} strokeWidth={5} transform={`rotate(${h * 30 + m / 2})`} />
          <line y1={7} y2={-34} strokeWidth={3.5} transform={`rotate(${m * 6})`} />
        </g>
        <circle r={4} fill="var(--line-data)" />
      </svg>
      <div>
        <p className="font-display text-3xl font-semibold tabular-nums">{time ?? "--:--"}</p>
        <p className="mt-1 text-sm text-muted-foreground">Local time in Brussels</p>
      </div>
    </div>
  );
}
