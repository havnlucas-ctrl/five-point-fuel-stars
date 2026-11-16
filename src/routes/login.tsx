import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [
    { title: "Login — Forma" }, { name: "description", content: "Sign in to your Forma account." },
    { property: "og:title", content: "Login — Forma" }, { property: "og:description", content: "Sign in to your Forma account." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (<Page title="Login"><form onSubmit={(e) => { e.preventDefault(); alert("Accounts are not connected yet."); }} className="max-w-sm space-y-3"><input type="email" required aria-label="Email" placeholder="Email" autoComplete="email" className="w-full border border-foreground bg-background px-4 py-3" /><input type="password" required aria-label="Password" placeholder="Password" autoComplete="current-password" className="w-full border border-foreground bg-background px-4 py-3" /><Button type="submit" className="h-12 w-full">Sign in</Button></form></Page>),
});
