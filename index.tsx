import { createFileRoute } from "@tanstack/react-router";
import { CommandCenter } from "@/components/command/CommandCenter";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Executive Command Center · PBSC One-Tap" },
      {
        name: "description",
        content:
          "A zero-typing Personal Balanced Scorecard with voice, four-perspective rings, PDCA coaching, and weekly KPI momentum.",
      },
      { property: "og:title", content: "PBSC Executive Command Center" },
      {
        property: "og:description",
        content: "Diagnose what holds you back and lead your life with one tap or your voice.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CommandCenter,
});
