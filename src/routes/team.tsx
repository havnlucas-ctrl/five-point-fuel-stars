import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [
    { title: "The Team — Forma" }, { name: "description", content: "Meet the people behind Forma." },
    { property: "og:title", content: "The Team — Forma" }, { property: "og:description", content: "Meet the people behind Forma." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="The Team"><p>Forma was founded by Lucas Kislinger. More team profiles are coming soon.</p></Page>),
});
