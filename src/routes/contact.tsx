import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { Page } from "@/components/Page";
import { CareLinks } from "@/components/PolicyPage";
import { Button } from "@/components/ui/button";

const d = "Contact FORMA Customer Care at forma.ca@outlook.com for orders, returns, warranty claims and questions.";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Customer Care — Forma" }, { name: "description", content: d }, { property: "og:title", content: "Customer Care — Forma" }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Contact,
});
const field = "h-12 w-full rounded-md border border-input bg-background px-4 text-base";
function Contact() {
  const [opened, setOpened] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const body = `Name: ${get("name")}\nEmail: ${get("email")}\nOrder number: ${get("order") || "—"}\n\n${get("message")}`;
    window.location.href = `mailto:forma.ca@outlook.com?subject=${encodeURIComponent(`Customer Care request${get("order") ? ` — order ${get("order")}` : ""}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  return <Page title="Customer Care"><CareLinks />
    <p>Questions about an order, a return, or a warranty claim? Our team reviews requests within 24–48 hours.</p>
    <a href="mailto:forma.ca@outlook.com" className="inline-flex items-center gap-3 font-semibold"><Mail className="h-5 w-5" />forma.ca@outlook.com</a>
    <form onSubmit={submit} className="grid gap-4 rounded-lg border border-border p-6 text-base sm:grid-cols-2">
      <label className="grid gap-2 font-semibold">Name<input name="name" required className={field} /></label>
      <label className="grid gap-2 font-semibold">Email<input name="email" type="email" required className={field} /></label>
      <label className="grid gap-2 font-semibold sm:col-span-2">Order number <span className="text-sm font-normal text-muted-foreground">Optional</span><input name="order" className={field} /></label>
      <label className="grid gap-2 font-semibold sm:col-span-2">Message<textarea name="message" required rows={5} className="w-full rounded-md border border-input bg-background p-4 text-base" /></label>
      <div className="sm:col-span-2"><Button type="submit" size="lg" className="h-12 px-6">Send message</Button>
      <p className="mt-3 text-sm text-muted-foreground" role="status">{opened ? "Your email app should now be open with your message ready — press send there to reach us." : "Sending opens your email app with your message filled in."}</p></div>
    </form>
  </Page>;
}
