import { useState } from "react";
import { createRootRoute, HeadContent, Scripts, Outlet } from "@tanstack/react-router";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiConnectProvider } from "@tensorpass/aiconnect-react";
import appCss from "@/styles/app.css?url";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "AFM SecureDesk",
  description:
    "A 15-point security check-up for small businesses in Ahmedabad — clinics, CA/law firms, pharma, and co-working spaces — with a plain-language report and optional ongoing cover.",
  // TODO: replace with the real street address once finalised (see src/config/site.ts).
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: "Ahmedabad",
  url: "https://TODO-your-domain.example", // TODO
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AFM SecureDesk — Security check-up for small businesses in Ahmedabad" },
      {
        name: "description",
        content:
          "A 15-point security check-up for clinics, CA/law firms, pharma MSMEs and co-working spaces in Ahmedabad. Free walkthrough, plain-language report, no jargon.",
      },
      { property: "og:title", content: "AFM SecureDesk — Know your risk. Fix it. Prove it's fixed." },
      {
        property: "og:description",
        content:
          "A 15-point security check-up for small businesses in Ahmedabad. Free walkthrough, plain report, no obligation.",
      },
      { property: "og:type", content: "website" },
      // TODO: add an og:image once a real screenshot/graphic exists — social previews look broken without one.
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // TODO: replace with a real favicon file in /public once branding is finalised.
      { rel: "icon", href: "/favicon.svg" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  // AiConnect() checks for `window` itself and stays in its "checking" state when built during
  // a server render, so it's safe to construct unconditionally here — no extra client-only
  // guard is needed. `useState(() => ...)` makes one instance per component instance (not a
  // module-level singleton), so a Cloudflare Worker that reuses its module scope across
  // requests never shares one visitor's connection with another's.
  const [aiConnectClient] = useState(() => new AiConnect());

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <AiConnectProvider client={aiConnectClient}>
          <Outlet />
        </AiConnectProvider>
        <Scripts />
      </body>
    </html>
  );
}
