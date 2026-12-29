import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero } from "@/components/site/PageHero";
import { NextStop } from "@/components/site/NextStop";
import { skillGroups, certifications } from "@/data/skills";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills & Stack — KamTech Solutions" },
      {
        name: "description",
        content:
          "The full KamTech Solutions toolkit — languages, frameworks, cloud, data and AI, testing, and infrastructure.",
      },
      { property: "og:title", content: "Skills & Stack — KamTech Solutions" },
      {
        property: "og:description",
        content: "A categorized look at the tools KamTech uses in production.",
      },
    ],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  return (
    <SiteShell>
      <PageHero
        title={<>The tools behind the work.</>}
        subtitle="Production-tested across banking, mobility, search, and enterprise platforms. Grouped by what they actually do, not by buzzwords."
      />

      <section className="container-page py-14 md:py-20">
        <dl className="border-t-2 border-foreground">
          {skillGroups.map((g) => (
            <div
              key={g.title}
              className="grid gap-x-10 gap-y-2 border-b border-border py-7 md:grid-cols-[1fr_2.4fr]"
            >
              <dt>
                <h2 className="text-lg font-semibold">{g.title}</h2>
              </dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1 font-display text-lg text-muted-foreground md:text-2xl">
                {g.skills.map((s) => (
                  <span key={s} className="transition-colors hover:text-primary">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div id="training" className="mt-20 scroll-mt-24">
          <h2 className="text-3xl font-semibold">Certifications & training</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {certifications.map((c) => (
              <div key={c.name} className="border-t-4 border-primary pt-5">
                <h3 className="text-xl font-semibold">{c.name}</h3>
                <p className="mt-2 text-muted-foreground">
                  {c.issuer}, {c.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <NextStop />
    </SiteShell>
  );
}
