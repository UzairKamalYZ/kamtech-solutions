import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero } from "@/components/site/PageHero";
import { NextStop } from "@/components/site/NextStop";
import { ServiceList } from "@/components/site/ServiceList";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — KamTech Solutions" },
      {
        name: "description",
        content:
          "Enterprise Java, cloud & DevOps, data and AI engineering, system integration, modernization, and technical consulting from KamTech Solutions.",
      },
      { property: "og:title", content: "Services — KamTech Solutions" },
      {
        property: "og:description",
        content:
          "What KamTech Solutions does — and how we partner with engineering teams in banking and enterprise.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteShell>
      <PageHero
        title={<>What we build, and how we build it.</>}
        subtitle="Six focused practices, each backed by 15+ years of production engineering. We work as senior contributors inside your team, not as outside consultants throwing decks over a wall."
      />

      <section className="container-page pb-20 pt-10 md:pb-28">
        <h2 className="sr-only">Our six practices</h2>
        <ServiceList detailed />
      </section>
      <NextStop />
    </SiteShell>
  );
}
