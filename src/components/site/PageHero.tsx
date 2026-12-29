import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { nav } from "@/data/site";

/** Page opening with an in-carriage route strip: where you are, and what the next stop is. */
export function PageHero({ title, subtitle }: { title: ReactNode; subtitle?: ReactNode }) {
  const pathname = useLocation({ select: (l) => l.pathname.replace(/\/$/, "") || "/" });
  const here = nav.findIndex((n) => n.to === pathname);
  const next = nav[here + 1];

  return (
    <section className="border-b border-border bg-surface">
      <div className="container-page pb-8 pt-14 md:pt-24">
        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground md:text-lg">
            {subtitle}
          </p>
        )}

        <nav aria-label="Route through this site" className="mt-12 md:mt-20">
          <ol className="hidden md:flex">
            {nav.map((n, i) => (
              <li key={n.to} className="group/stop relative flex-1 last:flex-none last:pr-2">
                {i < nav.length - 1 && (
                  <span
                    aria-hidden
                    className={`absolute left-2 right-[-0.5rem] top-[7px] h-1.5 ${i < here ? "bg-primary" : "bg-border"}`}
                  />
                )}
                <Link
                  to={n.to}
                  activeOptions={{ exact: true }}
                  className="relative block w-fit text-sm font-medium text-muted-foreground hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
                >
                  <span
                    aria-hidden
                    className={`mb-3 block h-5 w-5 rounded-full border-4 ${i === here ? "border-foreground bg-background" : i < here ? "border-primary bg-background" : "border-border bg-background"}`}
                  />
                  {n.label}
                </Link>
              </li>
            ))}
          </ol>
          {next && (
            <Link
              to={next.to}
              className="inline-flex min-h-11 items-center gap-3 font-semibold text-primary md:hidden"
            >
              <span aria-hidden className="h-4 w-4 rounded-full border-4 border-primary" />
              Next stop: {next.label} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </nav>
      </div>
    </section>
  );
}
