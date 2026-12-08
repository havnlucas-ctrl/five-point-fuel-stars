import { Link, useRouterState } from "@tanstack/react-router";
import { ShoppingBag, User, Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import logo from "@/assets/forma-teal-logo.png.asset.json";
import { Announcement } from "@/components/Announcement";

const storyLinks = [{ label: "About", to: "/about" }, { label: "The Team", to: "/team" }, { label: "Newsletter", to: "/newsletter" }, { label: "Fundraising", to: "/fundraising" }, { label: "Donations", to: "/donations" }] as const;
const nav = [{ label: "Home", to: "/" }, { label: "Our Products", to: "/products" }, { label: "How It Works", to: "/how-it-works" }] as const;
const productLinks = [{ label: "All Products", type: undefined }, { label: "PRE Workout", type: "PRE" }, { label: "POST Workout", type: "POST" }] as const;
export function SiteHeader() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setOpen(false); }, [path]);
  return <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"><Announcement />
    <div className="site-container flex h-20 items-center justify-between gap-4">
      <Link to="/" aria-label="Forma home"><img src={logo.url} alt="Forma" width={364} height={94} className="h-9 w-auto md:h-10" /></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
        {nav.map(n => n.to === "/products" ? <div key={n.to} className="group relative"><Button asChild variant="ghost" className={`px-4 ${path.startsWith("/products") ? "text-foreground" : "text-muted-foreground"}`}><Link to="/products">{n.label}<ChevronDown className="h-3 w-3" /></Link></Button><div className="nav-dropdown invisible absolute left-0 top-full min-w-48 rounded-lg border border-border bg-background p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">{productLinks.map(p => <Button asChild variant="ghost" key={p.label} className="w-full justify-start"><Link to="/products" search={p.type ? { type: p.type } : {}}>{p.label}</Link></Button>)}</div></div> : <Button asChild variant="ghost" key={n.to} className={`px-4 ${path === n.to ? "text-foreground" : "text-muted-foreground"}`}><Link to={n.to} aria-current={path === n.to ? "page" : undefined}>{n.label}</Link></Button>)}
        <div className="group relative"><Button asChild variant="ghost" className="text-muted-foreground"><Link to="/about">Our Story<ChevronDown className="h-3 w-3" /></Link></Button><div className="nav-dropdown invisible absolute left-0 top-full min-w-48 rounded-lg border border-border bg-background p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">{storyLinks.map(n => <Button asChild variant="ghost" key={n.to} className="w-full justify-start"><Link to={n.to}>{n.label}</Link></Button>)}</div></div>
        <Button asChild variant="ghost" className={path === "/contact" ? "text-foreground" : "text-muted-foreground"}><Link to="/contact">Customer Care</Link></Button>
      </nav>
      <div className="flex items-center gap-1.5 md:gap-3">
        <Button asChild variant="ghost" size="icon" title="Login"><Link to="/login" aria-label="Login"><User strokeWidth={1.5} /></Link></Button>
        <Button asChild variant="ghost" size="icon" className="relative" title="Cart"><Link to="/cart" aria-label={`Cart${count ? `, ${count} items` : ""}`}><ShoppingBag strokeWidth={1.5} />{count > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground">{count}</span>}</Link></Button>
        <Button asChild className="hidden h-10 px-5 sm:inline-flex"><Link to="/shop">Shop<ArrowUpRight /></Link></Button>
        <Button variant="ghost" size="icon" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="lg:hidden">{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {open && <nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-menu max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background px-6 py-5 lg:hidden">{[...nav, { label: "Our Story", to: "/about" } as const, { label: "Customer Care", to: "/contact" } as const, { label: "Shop", to: "/shop" } as const].map(n => <Button asChild variant="ghost" key={n.to} className="h-12 w-full justify-between text-lg"><Link to={n.to}>{n.label}<ArrowUpRight /></Link></Button>)}<div className="mt-4 grid grid-cols-2 gap-1 border-t border-border pt-4">{productLinks.filter(p => p.type).map(p => <Button asChild variant="ghost" key={p.label} className="justify-start text-muted-foreground"><Link to="/products" search={p.type ? { type: p.type } : {}}>{p.label}</Link></Button>)}{[...storyLinks.filter(n => n.to !== "/about"), { label: "Returns", to: "/returns" } as const, { label: "Warranty", to: "/warranty" } as const, { label: "FAQs", to: "/faq" } as const].map(n => <Button asChild variant="ghost" key={n.to} className="justify-start text-muted-foreground"><Link to={n.to}>{n.label}</Link></Button>)}</div></nav>}
  </header>;
}
