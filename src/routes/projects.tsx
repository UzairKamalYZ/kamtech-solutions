import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero } from "@/components/site/PageHero";
import { NextStop } from "@/components/site/NextStop";
import { lines, linesOf, type LineId } from "@/data/network";
import { projects, type Project } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — KamTech Solutions" },
      {
        name: "description",
        content:
          "Selected work from KamTech Solutions — Isabel multibanking, Sentiance AI, IntuiRA knowledge platform, and more across 15+ years.",
      },
      { property: "og:title", content: "Projects — KamTech Solutions" },
      {
        property: "og:description",
        content:
          "A portfolio of enterprise platforms, banking APIs, and data/AI systems built and maintained by KamTech Solutions.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const ordered = [
    ...projects.filter((p) => p.status === "current"),
    ...projects.filter((p) => p.status === "previous"),
  ];
  const calls = ordered.map((p) => linesOf(p.slug));
  const firstPrevious = ordered.findIndex((p) => p.status === "previous");

  return (
    <SiteShell>
      <PageHero
        title={<>Platforms we've shipped and still ship.</>}
        subtitle="From multibanking APIs serving thousands of Belgian organizations to AI-driven mobility platforms — a snapshot of the systems behind the headlines."
      />

      <section className="container-page py-14 md:py-20">
        <ul className="mb-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          {lines.map((l) => (
            <li key={l.id} className="flex items-center gap-2.5">
              <span className="h-2 w-6 rounded-full" style={{ background: l.color }} />
              {l.name}
            </li>
          ))}
        </ul>

        {ordered.map((p, i) => (
          <div key={p.slug} className="grid grid-cols-[3.5rem_1fr] gap-4 md:grid-cols-[5rem_1fr]">
            <Rail index={i} calls={calls} confidential={p.status === "current"} />
            <div className={i < ordered.length - 1 ? "border-b border-border" : ""}>
              {(i === 0 || i === firstPrevious) && (
                <h2 className="pt-8 font-semibold text-primary">
                  {i === 0 ? "Current engagements" : "Previous work"}
                </h2>
              )}
              <ProjectStop project={p} />
            </div>
          </div>
        ))}
      </section>
      <NextStop />
    </SiteShell>
  );
}

/** One row's slice of the route diagram. Lines run from their first call to their last. */
function Rail({
  index,
  calls,
  confidential,
}: {
  index: number;
  calls: LineId[][];
  confidential: boolean;
}) {
  return (
    <div aria-hidden className="relative">
      {lines.map((l, n) => {
        const first = calls.findIndex((c) => c.includes(l.id));
        const last = calls.map((c) => c.includes(l.id)).lastIndexOf(true);
        if (index < first || index > last) return null;
        const stops = calls[index].includes(l.id);
        return (
          <span key={l.id} className="absolute inset-y-0 w-2" style={{ left: `${n * 27}%` }}>
            <span
              className="absolute inset-x-0"
              style={{
                top: index === first ? "4.5rem" : 0,
                bottom: index === last ? "calc(100% - 4.5rem)" : 0,
                background: confidential
                  ? `repeating-linear-gradient(${l.color} 0 12px, transparent 12px 20px)`
                  : l.color,
              }}
            />
            {stops && (
              <span className="absolute -left-1 top-16 h-4 w-4 rounded-full border-[3px] border-foreground bg-background" />
            )}
          </span>
        );
      })}
    </div>
  );
}

function ProjectStop({ project: p }: { project: Project }) {
  return (
    <article
      id={p.slug}
      className="grid scroll-mt-20 gap-x-12 gap-y-5 pb-12 pt-6 lg:grid-cols-[1fr_1.4fr]"
    >
      <div>
        <h3 className="text-2xl font-semibold leading-tight md:text-4xl">{p.name}</h3>
        <p className="mt-3 text-muted-foreground">{p.client}</p>
        <p className="mt-1 font-medium">{p.period}</p>
      </div>
      <div>
        <p className="leading-relaxed md:text-lg">{p.summary}</p>
        <ul className="mt-5 list-disc space-y-1.5 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        {p.stack[0] !== "Confidential" && (
          <p className="mt-5 text-sm font-medium">{p.stack.join(", ")}</p>
        )}
      </div>
    </article>
  );
}
