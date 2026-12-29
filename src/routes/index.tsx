import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { DepartureBoard } from "@/components/site/DepartureBoard";
import { NetworkMap } from "@/components/site/NetworkMap";
import { NextStop } from "@/components/site/NextStop";
import { ServiceList } from "@/components/site/ServiceList";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KamTech Solutions — Enterprise software engineering, Brussels" },
      {
        name: "description",
        content:
          "KamTech Solutions is a Brussels-based IT consultancy specializing in enterprise Java, cloud platforms, and data/AI engineering for banking and regulated industries.",
      },
      { property: "og:title", content: "KamTech Solutions — Enterprise software engineering" },
      {
        property: "og:description",
        content:
          "Independent IT consultancy building dependable banking, data and platform software from Brussels.",
      },
    ],
  }),
  component: HomePage,
});

const stats = [
  { value: "15+", label: "years building production systems" },
  { value: "20M+", label: "end users served via our platforms" },
  { value: "B2B", label: "banking, AI and enterprise" },
];

function HomePage() {
  const current = projects.filter((p) => p.status === "current");

  return (
    <SiteShell>
      <section className="container-page pb-20 pt-12 md:pt-16">
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <h1 className="text-balance text-[2.75rem] font-semibold leading-[1.02] md:text-7xl">
            Engineering software that enterprises trust.
          </h1>
          <div>
            <p className="leading-relaxed text-muted-foreground md:text-lg">{site.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex min-h-12 items-center rounded-md border border-input px-5 font-semibold transition-colors hover:border-foreground"
              >
                See our work
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-14">
          <NetworkMap />
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <dl className="container-page grid gap-8 py-12 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-muted-foreground">{s.label}</dt>
              <dd className="font-display text-5xl font-semibold tracking-tight md:text-6xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-page py-20 md:py-28">
        <h2 className="max-w-2xl text-3xl font-semibold md:text-5xl">
          How we help engineering teams ship
        </h2>
        <ServiceList />
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-page grid gap-10 py-20 md:grid-cols-[1fr_2fr] md:py-24">
          <h2 className="text-3xl font-semibold">Where we are now</h2>
          <div className="space-y-12">
            {current.map((p) => (
              <article key={p.slug}>
                <h3 className="text-balance text-2xl font-semibold leading-snug md:text-4xl">
                  {p.client}
                </h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{p.summary}</p>
                <p className="mt-4 font-medium">{p.period}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-3xl font-semibold md:text-4xl">A toolkit for every platform</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Seven families of tools, all used in production. Flip the board, or{" "}
            <Link to="/skills" className="font-semibold text-primary underline underline-offset-4">
              read the full list
            </Link>
            .
          </p>
        </div>
        <DepartureBoard />
      </section>

      <NextStop />
    </SiteShell>
  );
}
