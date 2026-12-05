import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import Analytics from "../components/zeploy/Analytics";
import Zee from "../components/zeploy/Zee";
import { SafeComponentGuard } from "../components/zeploy/SafeComponentGuard";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-semibold text-text-heading">404</h1>
        <h2 className="mt-4 text-lg font-semibold text-text-heading">Page not found</h2>
        <p className="mt-2 text-sm text-text-muted">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-[8px] bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="max-w-md text-center">
        <h1 className="text-lg font-semibold tracking-tight text-text-heading">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-[8px] bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-[8px] border border-border-strong bg-transparent px-4 py-2 text-sm font-medium text-text transition-colors hover:bg-surface-hover"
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
      { title: "Zeploy Tech | Software Studio for Web, Mobile & AI" },
      { name: "description", content: "Zeploy Tech builds websites, mobile apps, AI tools and cloud software for growing businesses, with one team from first idea to launch and beyond." },
      {
        name: "keywords",
        content:
          "Zeploy Tech, software company Pakistan, web development, mobile app development, SaaS development, AI automation, cloud hosting, MVP development, Lahore",
      },
      { name: "author", content: "Zeploy Tech" },
      { name: "theme-color", content: "#0B1628" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Zeploy Tech" },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: "https://www.zeploy.tech/" },
      { property: "og:title", content: "Zeploy Tech | Software Studio for Web, Mobile & AI" },
      { property: "og:description", content: "Websites, mobile apps, AI and cloud, built by one team from start to finish." },
      { property: "og:image", content: "https://www.zeploy.tech/og-image.jpg" },
      { property: "og:image:secure_url", content: "https://www.zeploy.tech/og-image.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Zeploy Tech: software that works for your business" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Zeploy Tech | Software Studio for Web, Mobile & AI" },
      { name: "twitter:description", content: "Websites, mobile apps, AI and cloud, built by one team from start to finish." },
      { name: "twitter:image", content: "https://www.zeploy.tech/og-image.jpg" },
      { name: "twitter:image:alt", content: "Zeploy Tech: software that works for your business" },
    ],
    links: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&family=Outfit:wght@300..700&display=swap",
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* Hero lock: on laptops and desktops (fine pointer, landscape) the hero is laid out at a 1920 x 844 design
            size and scaled to fill the window below the navbar, so browser zoom never changes the opening view.
            The navbar itself zooms normally (its height follows --page-zoom, mirrored here as --nav-h). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var W=1920,H=844;function a(){var d=document.documentElement,w=innerWidth,h=innerHeight,z=w>=3800?2:w>=3200?1.7:w>=2700?1.45:w>=2300?1.25:w>=2000?1.1:1,N=76*z,l=matchMedia('(pointer:fine)').matches&&w/h>=1.25;d.classList.toggle('desk-lock',l);d.style.setProperty('--nav-h',N+'px');d.style.setProperty('--hz',l?String(Math.min(w/W,(h-N)/H)):'1')}a();addEventListener('resize',a);var m=matchMedia('(pointer:fine)');m.addEventListener&&m.addEventListener('change',a)})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Zeploy Tech",
              url: "https://www.zeploy.tech",
              logo: "https://www.zeploy.tech/icon-512.png",
              image: "https://www.zeploy.tech/og-image.jpg",
              description:
                "Zeploy Tech builds websites, mobile apps, AI tools and cloud software for growing businesses, with one team from first idea to launch and beyond.",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                addressCountry: "Pakistan",
                addressLocality: "Lahore",
                addressRegion: "Punjab",
              },
              sameAs: [
                "https://www.linkedin.com/company/zeploy-tech/",
                "https://www.instagram.com/zeploy.tech/",
                "https://www.facebook.com/zeploytech",
              ],
            }),
          }}
        />
      </head>
      <body>
        {children}
        <SpeedInsights />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SafeComponentGuard name="Analytics">
        <Analytics />
      </SafeComponentGuard>
      <SafeComponentGuard name="Zee">
        <Zee />
      </SafeComponentGuard>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}

