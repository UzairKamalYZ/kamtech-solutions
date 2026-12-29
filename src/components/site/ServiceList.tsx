import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";

/** Services as wayfinding signs; each leads to an enquiry with its topic already filled in. */
export function ServiceList({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="mt-12 border-t-2 border-foreground">
      {services.map((s) => (
        <article
          key={s.title}
          className="group relative grid gap-x-8 gap-y-3 border-b border-border py-7 transition-colors hover:bg-surface md:grid-cols-[3rem_1fr_1.4fr_2rem] md:items-start md:px-4"
        >
          <s.icon className="h-8 w-8 text-primary" strokeWidth={1.75} aria-hidden />
          <h3 className="text-xl font-semibold md:text-2xl">
            <Link
              to="/contact"
              search={{ topic: s.title }}
              aria-label={`${s.title}: ask about this service`}
              className="after:absolute after:inset-0"
            >
              {s.title}
            </Link>
          </h3>
          <div>
            <p className="leading-relaxed text-muted-foreground">{s.summary}</p>
            {detailed && <p className="mt-3 text-sm font-medium">{s.tags.join(", ")}</p>}
          </div>
          <ArrowRight
            aria-hidden
            className="hidden h-6 w-6 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary md:block"
          />
        </article>
      ))}
    </div>
  );
}
