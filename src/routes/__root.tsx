import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  Link,
} from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display font-bold text-gold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">Cette page n'existe pas ou a été déplacée.</p>
        <Link to="/" className="mt-6 inline-flex items-center px-5 py-2 rounded-full bg-chili text-white font-semibold">Retour</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Oops, quelque chose a mal tourné</h1>
        <div className="mt-6 flex gap-2 justify-center">
          <button onClick={() => { router.invalidate(); reset(); }} className="px-5 py-2 rounded-full bg-chili text-white font-semibold">Réessayer</button>
          <a href="/" className="px-5 py-2 rounded-full border border-border">Accueil</a>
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
      { title: "Los Amigos — Mexican Restaurant, Lounge & Bar · Lomé" },
      { name: "description", content: "Los Amigos, restaurant mexicain, lounge et bar au cœur de Lomé. Tacos, fajitas, margaritas et ambiance festive." },
      { name: "theme-color", content: "#1A1A1A" },
      { property: "og:title", content: "Los Amigos — Mexican Vibes in the Heart of Lomé" },
      { property: "og:description", content: "Restaurant Mexicain · Lounge · Bar à Lomé, Togo." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Los Amigos Lomé" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;900&family=Inter:wght@300;400;500;600;700&family=Libre+Baskerville:ital@0;1&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <head><HeadContent /></head>
      <body className="bg-charcoal text-cream antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const standalone = pathname.startsWith("/table") || pathname.startsWith("/reception") || pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      {!standalone && <Navbar />}
      <AnimatePresence mode="wait">
        <main key={pathname} className={standalone ? "" : "pt-0"}>
          <Outlet />
        </main>
      </AnimatePresence>
      {!standalone && <Footer />}
      {!standalone && <CartDrawer />}
    </QueryClientProvider>
  );
}
