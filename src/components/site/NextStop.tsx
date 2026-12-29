import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

/** Closing call to action: the four lines arrive at the visitor's own project. */
export function NextStop() {
  return (
    <section className="next-stop overflow-hidden bg-board text-board-foreground">
      <div className="container-page grid items-center gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <div>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-5xl">
            Have a system that needs a steady pair of hands?
          </h2>
          <p className="mt-5 max-w-lg text-board-foreground/75">
            Let's talk about your platform, the team behind it, and where KamTech can help.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-board-foreground px-6 font-semibold text-board transition-transform hover:-translate-y-0.5"
          >
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <svg viewBox="0 0 400 220" className="w-full overflow-visible" aria-hidden>
          {/* Beside the text the lines drop in from above; stacked on phones they enter from the left. */}
          <g fill="none" strokeWidth={10} strokeLinejoin="round" className="hidden md:block">
            <path d="M100 -900V43L140 83H330" stroke="var(--line-web)" />
            <path d="M85 -900V52L131 98H330" stroke="var(--line-java)" />
            <path d="M70 -900V61L122 113H330" stroke="var(--line-cloud)" />
            <path d="M55 -900V70L113 128H330" stroke="var(--line-data)" />
          </g>
          <g fill="none" strokeWidth={10} strokeLinejoin="round" className="md:hidden">
            <path d="M-900 20H120L183 83H330" stroke="var(--line-web)" />
            <path d="M-900 98H330" stroke="var(--line-java)" />
            <path d="M-900 160H105L152 113H330" stroke="var(--line-cloud)" />
            <path d="M-900 210H115L197 128H330" stroke="var(--line-data)" />
          </g>
          <rect
            x={312}
            y={70}
            width={36}
            height={71}
            rx={18}
            fill="var(--board)"
            stroke="var(--board-foreground)"
            strokeWidth={6}
          />
          <text
            x={330}
            y={176}
            textAnchor="middle"
            fontSize={18}
            fontWeight={600}
            className="font-display"
            fill="currentColor"
          >
            Your project
          </text>
        </svg>
      </div>
    </section>
  );
}
