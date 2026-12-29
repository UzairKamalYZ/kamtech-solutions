import { RefreshCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@/data/skills";

const CELLS = 17;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const pad = (s: string) => s.toUpperCase().padEnd(CELLS).slice(0, CELLS);
const rows = skillGroups.map((g) => ({
  title: g.title,
  // Names longer than the board are listed on the skills page instead of being cut off here.
  skills: g.skills.filter((s) => s.length <= CELLS),
}));
const textAt = (turn: number) => rows.map((r) => pad(r.skills[turn % r.skills.length]));

/** A split-flap board: flips once when it scrolls into view, then on request. */
export function DepartureBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [turn, setTurn] = useState(0);
  const [text, setText] = useState(() => textAt(0));

  const flipTo = (next: number) => {
    window.clearInterval(timer.current);
    setTurn(next);
    const target = textAt(next);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(target);
      return;
    }
    let tick = 0;
    timer.current = window.setInterval(() => {
      tick++;
      let settled = true;
      const frame = target.map((row, r) =>
        Array.from(row, (ch, c) => {
          if (tick >= 5 + c + r * 2) return ch;
          settled = false;
          return GLYPHS[(tick * 7 + c * 5 + r * 11) % GLYPHS.length];
        }).join(""),
      );
      setText(frame);
      if (settled) window.clearInterval(timer.current);
    }, 55);
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        flipTo(1);
      },
      { threshold: 0.4 },
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      window.clearInterval(timer.current);
    };
  }, []);

  return (
    <div ref={ref}>
      <div
        aria-hidden
        data-decorative
        className="space-y-4 rounded-lg bg-board p-4 text-board-foreground md:space-y-2 md:p-6"
      >
        {rows.map((r, i) => (
          <div key={r.title} className="grid items-center gap-1.5 md:grid-cols-[13rem_1fr]">
            <span className="text-sm text-board-foreground/70">{r.title}</span>
            <span className="grid grid-cols-[repeat(17,minmax(0,1fr))] gap-[2px] md:gap-1">
              {Array.from(text[i], (ch, c) => (
                <span key={c} className="flap">
                  {ch}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
      <dl className="sr-only">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <dt>{g.title}</dt>
            <dd>{g.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={() => flipTo(turn + 1)}
        className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary hover:underline"
      >
        <RefreshCw className="h-4 w-4" /> Flip the board
      </button>
    </div>
  );
}
