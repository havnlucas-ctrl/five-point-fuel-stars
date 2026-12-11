import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/newsletter")({
  head: () => ({ meta: [
    { title: "Newsletter — Forma" }, { name: "description", content: "Sign up for Forma news and launches." },
    { property: "og:title", content: "Newsletter — Forma" }, { property: "og:description", content: "Sign up for Forma news and launches." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="Newsletter"><p>Get launches, recipes and training tips.</p><p className="text-sm font-semibold text-muted-foreground">Demo only—your email won’t be saved.</p><form onSubmit={(e) => { e.preventDefault(); alert("Thanks for signing up!"); }} className="flex flex-col gap-3 sm:flex-row"><input type="email" required aria-label="Email address" placeholder="you@email.com" autoComplete="email" className="h-12 flex-1 rounded-md border border-border bg-card px-4" /><Button type="submit" className="h-12 px-6">Join</Button></form></Page>),
});
