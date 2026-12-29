import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ChatLauncher } from "../components/ChatLauncher";
import { SiteShell } from "../components/site/SiteShell";
import { THEME_KEY } from "../components/site/ThemeToggle";

// Runs before first paint so a saved dark theme never flashes light.
const restoreTheme = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.classList.add("dark")}catch{}`;

function NotFoundComponent() {
  return (
    <SiteShell>
      <section className="container-page py-24 md:py-36">
        <svg viewBox="0 0 600 40" className="mb-10 w-full max-w-xl" aria-hidden>
          <path d="M0 20H470" stroke="var(--line-java)" strokeWidth={10} />
          <path d="M490 20H600" stroke="var(--border)" strokeWidth={10} strokeDasharray="12 10" />
          <circle
            cx={470}
            cy={20}
            r={14}
            fill="var(--background)"
            stroke="var(--foreground)"
            strokeWidth={6}
          />
        </svg>
        <h1 className="text-5xl font-semibold md:text-7xl">End of the line.</h1>
        <p className="mt-5 max-w-md text-lg text-muted-foreground">
          There is no page at this address. It may have moved, or the link may be mistyped.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-12 items-center rounded-md bg-primary px-6 font-semibold text-primary-foreground"
        >
          Back to the home page
        </Link>
      </section>
    </SiteShell>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "KamTech Solutions" },
      {
        name: "description",
        content:
          "Brussels-based IT consultancy specializing in enterprise Java, cloud platforms, and data/AI engineering.",
      },
      { name: "author", content: "KamTech Solutions" },
      { property: "og:title", content: "KamTech Solutions" },
      {
        property: "og:description",
        content:
          "Brussels-based IT consultancy specializing in enterprise Java, cloud platforms, and data/AI engineering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "KamTech Solutions" },
      {
        name: "twitter:description",
        content:
          "Brussels-based IT consultancy specializing in enterprise Java, cloud platforms, and data/AI engineering.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e87b185d-f453-4459-b279-3ddf0fec86a9/id-preview-b00a80b1--d014aaac-b17b-433f-b0ef-e430b2f3aff4.lovable.app-1782814683515.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e87b185d-f453-4459-b279-3ddf0fec86a9/id-preview-b00a80b1--d014aaac-b17b-433f-b0ef-e430b2f3aff4.lovable.app-1782814683515.png",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <ChatLauncher />
    </QueryClientProvider>
  );
}
