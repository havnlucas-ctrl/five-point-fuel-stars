import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";

export const Route = createFileRoute("/fundraising")({
  head: () => ({ meta: [
    { title: "Fundraising — Forma" }, { name: "description", content: "Support Forma's mission to make performance nutrition easier." },
    { property: "og:title", content: "Fundraising — Forma" }, { property: "og:description", content: "Support Forma's mission to make performance nutrition easier." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="Fundraising"><p>We are raising support to bring Forma to more athletes, gyms and campuses.</p></Page>),
});
