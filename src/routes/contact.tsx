import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contacts — Forma" }, { name: "description", content: "Get in touch with the Forma team." },
    { property: "og:title", content: "Contacts — Forma" }, { property: "og:description", content: "Get in touch with the Forma team." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="Contacts"><p>Questions, wholesale, or partnerships? Reach out and we will get back to you.</p><p className="font-semibold">Email: hello@forma.example</p></Page>),
});
