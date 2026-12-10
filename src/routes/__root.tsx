import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { useLang } from "../lib/i18n";

const GA_MEASUREMENT_ID = "G-ENDV0PFY4G";
const GA_CONSENT_KEY = "archika-analytics-consent";

function NotFoundComponent() {
  const en = useLang() === "en";
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>

        <h2 className="mt-4 text-xl font-semibold text-foreground">
          {en ? "Page not found" : "Seite nicht gefunden"}
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {en
            ? "The page you are looking for does not exist or has been moved."
            : "Die gesuchte Seite existiert nicht oder wurde verschoben."}
        </p>

        <div className="mt-6">
          <Link
            to={en ? "/en" : "/"}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {en ? "Go to homepage" : "Zur Startseite"}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error(error);
  const router = useRouter();
  const en = useLang() === "en";

  useEffect(() => {
    reportLovableError(error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {en ? "The page could not be loaded" : "Die Seite konnte nicht geladen werden"}
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          {en
            ? "An error occurred. Please try again."
            : "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut."}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {en ? "Try again" : "Erneut versuchen"}
          </button>

          <a
            href={en ? "/en" : "/"}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {en ? "Go to homepage" : "Zur Startseite"}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route =
  createRootRouteWithContext<{ queryClient: QueryClient }>()({
    head: () => ({
      meta: [
        { charSet: "utf-8" },

        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },

        {
          title:
            "ArchiKa | Externe Architektur- und BIM-Unterstützung für Architekturbüros",
        },

        {
          name: "description",
          content:
            "ArchiKa unterstützt Architekturbüros mit Ausführungsplanung, BIM, IFC und Architekturvisualisierung – remote und projektbezogen.",
        },

        {
          name: "author",
          content: "ArchiKa",
        },

        {
          name: "robots",
          content: "index, follow",
        },

        {
          property: "og:title",
          content:
            "ArchiKa | Externe Architektur- und BIM-Unterstützung für Architekturbüros",
        },

        {
          property: "og:description",
          content:
            "Externe Architektur- und BIM-Unterstützung für Architekturbüros – remote und projektbezogen.",
        },

        {
          property: "og:type",
          content: "website",
        },

        {
          property: "og:url",
          content: "https://archikprojekt.com/",
        },

        {
          property: "og:site_name",
          content: "ArchiKa",
        },

        {
          property: "og:image",
          content: "https://archikprojekt.com/images/renders/44.webp",
        },

        {
          property: "og:image:alt",
          content: "Architekturvisualisierung von ArchiKa",
        },

        {
          name: "twitter:card",
          content: "summary_large_image",
        },

        {
          name: "twitter:title",
          content:
            "ArchiKa | Externe Architektur- und BIM-Unterstützung für Architekturbüros",
        },

        {
          name: "twitter:description",
          content:
            "Externe Architektur- und BIM-Unterstützung für Architekturbüros – remote und projektbezogen.",
        },

        {
          name: "twitter:image",
          content: "https://archikprojekt.com/images/renders/44.webp",
        },

        {
          name: "referrer",
          content: "strict-origin-when-cross-origin",
        },

        {
          "http-equiv": "Content-Security-Policy",
          content: "frame-ancestors 'self'",
        },

        {
          "http-equiv": "X-Content-Type-Options",
          content: "nosniff",
        },
      ],

      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },

        {
          rel: "icon",
          href: "/favicon.ico",
          type: "image/x-icon",
        },
      ],
    }),

    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  });

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  return (
    <html lang={isEn ? "en-GB" : "de"}>
      <head>
        <HeadContent />

        <style>{`
          @font-face {
            font-family: "Barlow Local";
            src: url("/fonts/Barlow-Regular.woff2") format("woff2");
            font-weight: 400;
            font-style: normal;
            font-display: swap;
          }

          @font-face {
            font-family: "Barlow Semi Condensed Local";
            src: url("/fonts/BarlowSemiCondensed-Bold.woff2") format("woff2");
            font-weight: 700;
            font-style: normal;
            font-display: swap;
          }

          @font-face {
            font-family: "Instrument Serif Local";
            src: url("/fonts/InstrumentSerif-Regular.woff2") format("woff2");
            font-weight: 400;
            font-style: normal;
            font-display: swap;
          }
        `}</style>
      </head>

      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/**
 * Vercel Web Analytics: cookielos, daher ohne Einwilligung zulässig.
 * Zählt alle Besuche (Google Analytics nur nach Cookie-Zustimmung).
 * Das Skript liefert Vercel unter /_vercel/insights/script.js aus, sobald
 * Web Analytics im Projekt aktiviert ist.
 */
function VercelAnalytics() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.getElementById("archika-vercel-analytics")) return;

    const w = window as unknown as { va?: (...args: unknown[]) => void; vaq?: unknown[] };
    w.va =
      w.va ||
      function (...args: unknown[]) {
        (w.vaq = w.vaq || []).push(args);
      };

    const script = document.createElement("script");
    script.id = "archika-vercel-analytics";
    script.defer = true;
    script.src = "/_vercel/insights/script.js";
    document.head.appendChild(script);
  }, []);

  return null;
}

function GoogleAnalytics() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.localStorage.getItem(GA_CONSENT_KEY) !== "granted") {
      return;
    }

    if (document.getElementById("archika-google-analytics")) {
      return;
    }

    const script = document.createElement("script");
    script.id = "archika-google-analytics";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

    document.head.appendChild(script);

    const inlineScript = document.createElement("script");
    inlineScript.id = "archika-google-analytics-config";
    inlineScript.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', '${GA_MEASUREMENT_ID}', {
        anonymize_ip: true
      });
    `;

    document.head.appendChild(inlineScript);

    return () => {
      script.remove();
      inlineScript.remove();
    };
  }, []);

  return null;
}

/**
 * Klicks auf E-Mail-Links (mailto:) als GA-Ereignis messen.
 * gtag existiert nur nach Cookie-Zustimmung – ohne Zustimmung wird nichts gesendet.
 */
function ContactClickTracking() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href^="mailto:"]');
      if (!link) return;
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag === "function") {
        w.gtag("event", "contact_email_click", {
          link_url: link.getAttribute("href")?.split("?")[0],
          page_path: window.location.pathname,
        });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}

function AnalyticsConsentBanner() {
  const [visible, setVisible] = useState(false);
  const en = useLang() === "en";

  useEffect(() => {
    if (typeof window === "undefined") return;

    const consent = window.localStorage.getItem(GA_CONSENT_KEY);

    if (!consent) {
      setVisible(true);
    }
  }, []);

  const acceptAnalytics = () => {
    window.localStorage.setItem(GA_CONSENT_KEY, "granted");
    setVisible(false);
    window.location.reload();
  };

  const rejectAnalytics = () => {
    window.localStorage.setItem(GA_CONSENT_KEY, "denied");
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] border-t border-border bg-background/95 p-4 shadow-lg backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-foreground">
            {en ? "Privacy & analytics" : "Datenschutz & Analyse"}
          </p>

          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {en
              ? "We use Google Analytics to understand how visitors use our website and where they come from. Analytics only runs with your consent. You can change your choice at any time."
              : "Wir verwenden Google Analytics, um zu verstehen, wie Besucher unsere Website nutzen und woher sie kommen. Die Analyse erfolgt nur mit Ihrer Zustimmung. Sie können Ihre Auswahl jederzeit ändern."}
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={rejectAnalytics}
            className="rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {en ? "Decline" : "Ablehnen"}
          </button>

          <button
            type="button"
            onClick={acceptAnalytics}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {en ? "Accept" : "Akzeptieren"}
          </button>
        </div>
      </div>
    </div>
  );
}

function useImageProtection() {
  useEffect(() => {
    const isImage = (t: EventTarget | null) =>
      t instanceof HTMLElement &&
      (t.tagName === "IMG" || t.closest("[data-protect-image]"));

    const isFormField = (t: EventTarget | null) =>
      t instanceof HTMLElement &&
      t.closest(
        "input, textarea, select, [contenteditable='true']",
      ) !== null;

    const onContextMenu = (e: MouseEvent) => {
      if (!isFormField(e.target)) {
        e.preventDefault();
      }
    };

    const onDragStart = (e: DragEvent) => {
      if (isImage(e.target)) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useImageProtection();

  return (
    <QueryClientProvider client={queryClient}>
      <GoogleAnalytics />
      <ContactClickTracking />
      <VercelAnalytics />
      <Outlet />
      <AnalyticsConsentBanner />
    </QueryClientProvider>
  );
}