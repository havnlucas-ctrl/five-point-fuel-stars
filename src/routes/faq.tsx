import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "FAQs — Forma" }, { name: "description", content: "Frequently asked questions about Forma smoothies." },
    { property: "og:title", content: "FAQs — Forma" }, { property: "og:description", content: "Frequently asked questions about Forma smoothies." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="FAQs">{[["How do I make a Forma smoothie?","Add the frozen stars to a blender with water or milk, blend, and go."],["What is the difference between PRE and POST?","PRE is lighter for energy and hydration before a workout. POST is richer, with 25 g whey isolate protein for recovery."],["Do PRE flavors differ in strength?","No. Both PRE flavors share one formula — choose by taste."]].map(([q,a]) => (<details key={q} className="group border-b border-border pb-5"><summary className="cursor-pointer py-2 text-lg font-semibold marker:text-muted-foreground">{q}</summary><p className="pt-3 text-base text-muted-foreground">{a}</p></details>))}</Page>),
});
