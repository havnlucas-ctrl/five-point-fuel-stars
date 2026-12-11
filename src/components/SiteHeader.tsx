import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Announcement } from "@/components/Announcement";

const storyLinks = [{ label: "About", to: "/about" }, { label: "The Team", to: "/team" }, { label: "Newsletter", to: "/newsletter" }, { label: "Donations", to: "/donations" }] as const;
const careLinks = [{ label: "Contact Us", to: "/contact" }, { label: "Return & Refund Policy", to: "/returns" }, { label: "Product Warranty Policy", to: "/warranty" }, { label: "FAQ", to: "/faq" }] as const;
const nav = [{ label: "Home", to: "/" }, { label: "Blends", to: "/blends" }, { label: "How It Works", to: "/how-it-works" }] as const;
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setOpen(false); }, [path]);
  return <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"><Announcement />
    <div className="site-container flex h-20 items-center justify-between gap-4">
      <Link to="/" aria-label="Forma home"><img src="/images/forma-teal-logo.png" alt="Forma" width={364} height={94} className="h-9 w-auto md:h-10" /></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
        {nav.map(n => <Button asChild variant="ghost" key={n.to}><Link to={n.to} aria-current={path === n.to ? "page" : undefined}>{n.label}</Link></Button>)}
        {[{ label: "Our Story", links: storyLinks }, { label: "Customer Care", links: careLinks }].map(group => <div key={group.label} className="group relative">
          <Button variant="ghost" aria-haspopup="true">{group.label}<ChevronDown className="h-3 w-3" /></Button>
          <div className="nav-dropdown invisible absolute right-0 top-full min-w-64 rounded-lg border border-border bg-background p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">{group.links.map(n => <Button asChild variant="ghost" key={n.to} className="w-full justify-start"><Link to={n.to}>{n.label}</Link></Button>)}</div>
        </div>)}
      </nav>
      <div className="flex items-center gap-2"><Button asChild className="hidden h-10 px-5 sm:inline-flex"><Link to="/shop">Shop<ArrowUpRight /></Link></Button><Button variant="ghost" size="icon" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="lg:hidden">{open ? <X /> : <Menu />}</Button></div>
    </div>
    {open && <nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-menu max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-border bg-background px-6 py-5 lg:hidden">
      {[...nav, { label: "Shop", to: "/shop" } as const].map(n => <Button asChild variant="ghost" key={n.to} className="h-12 w-full justify-between"><Link to={n.to}>{n.label}<ArrowUpRight /></Link></Button>)}
      {[{ label: "Our Story", links: storyLinks }, { label: "Customer Care", links: careLinks }].map(group => <details key={group.label} className="border-t border-border py-3"><summary className="cursor-pointer font-semibold">{group.label}</summary><div className="mt-2 flex flex-col">{group.links.map(n => <Button asChild variant="ghost" key={n.to} className="h-auto min-h-12 justify-start whitespace-normal text-left"><Link to={n.to}>{n.label}</Link></Button>)}</div></details>)}
    </nav>}
  </header>;
}
