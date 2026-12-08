import { createFileRoute } from "@tanstack/react-router";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/faq";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "FAQs — Forma" }, { name: "description", content: "Frequently asked questions about Forma smoothies." },
    { property: "og:title", content: "FAQs — Forma" }, { property: "og:description", content: "Frequently asked questions about Forma smoothies." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <main className="section-shell faq-page"><p className="eyebrow">SUPPORT &amp; DETAILS</p><h1 className="section-title max-w-3xl">FREQUENTLY ASKED QUESTIONS</h1><p className="mb-12 mt-6 text-lg text-muted-foreground">Everything you need to know about prepping, storing, and training with FORMA.</p><div>{faqs.map(({ question, answer }) => <details key={question} className="faq-item group"><summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-lg font-semibold"><span>{question}</span><Plus className="h-5 w-5 shrink-0 group-open:hidden" /><Minus className="hidden h-5 w-5 shrink-0 group-open:block" /></summary><div className="faq-answer"><p className="max-w-3xl pb-6 leading-relaxed text-muted-foreground">{answer}</p></div></details>)}</div></main>,
});
