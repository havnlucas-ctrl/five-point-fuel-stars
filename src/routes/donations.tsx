import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";

export const Route = createFileRoute("/donations")({
  head: () => ({ meta: [
    { title: "Donations — Forma" }, { name: "description", content: "Donate to support Forma." },
    { property: "og:title", content: "Donations — Forma" }, { property: "og:description", content: "Donate to support Forma." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="Donations"><p>Every contribution helps us grow. Online donations are coming soon — contact us to give today.</p></Page>),
});
