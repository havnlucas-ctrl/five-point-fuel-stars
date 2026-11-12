import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";

export const Route = createFileRoute("/newsletter")({
  head: () => ({ meta: [
    { title: "Newsletter — Forma" }, { name: "description", content: "Sign up for Forma news and launches." },
    { property: "og:title", content: "Newsletter — Forma" }, { property: "og:description", content: "Sign up for Forma news and launches." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="Newsletter"><p>Get launches, recipes and training tips.</p><form onSubmit={(e) => { e.preventDefault(); alert("Thanks for signing up!"); }} className="flex gap-2"><input type="email" required placeholder="you@email.com" className="flex-1 border border-foreground bg-background px-4 py-3" /><button className="bg-foreground px-6 py-3 font-semibold uppercase text-background">Join</button></form></Page>),
});
