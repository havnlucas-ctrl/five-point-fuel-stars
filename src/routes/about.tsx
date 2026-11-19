import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { StarExplorer } from "@/components/StarExplorer";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Forma" }, { name: "description", content: "The story behind Forma frozen performance smoothies." },
    { property: "og:title", content: "About — Forma" }, { property: "og:description", content: "The story behind Forma frozen performance smoothies." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="About"><p>Forma makes pre-blended frozen smoothie stars designed around the two sides of performance: fuel before and recovery after.</p><p>Each five-point star combines real fruits and vegetables with functional nutrition blended throughout — no powders to measure or produce to prep.</p><h2 className="!mt-12 font-display text-3xl text-foreground">The five points of Forma</h2><p>Tap or hover each section of the star to explore what it stands for.</p><StarExplorer /></Page>),
});
