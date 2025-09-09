"use client";

import Script from "next/script";

export default function SpeculationRules() {
  return (
    <Script id="speculation-rules" type="speculationrules" strategy="afterInteractive">
      {JSON.stringify({
        prerender: [
          { where: { href_matches: "/about" }, eagerness: "moderate" },
          { where: { href_matches: "/contact" }, eagerness: "moderate" },
          { where: { href_matches: "/donate" }, eagerness: "eager" },
        ],
        prefetch: [
          { where: { href_matches: "/programs/*" }, eagerness: "moderate" }
        ]
      })}
    </Script>
  );
}
