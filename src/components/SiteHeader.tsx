import { Link } from "@tanstack/react-router";
import { ShoppingCart, User, ChevronDown } from "lucide-react";
import { useCart } from "@/lib/cart";
import logo from "@/assets/forma-logo.png.asset.json";

type Item = { label: string; to: string; children?: { label: string; to: string }[] };
const NAV: Item[] = [
  { label: "Home", to: "/" },
  { label: "Contacts", to: "/contact", children: [{ label: "FAQs", to: "/faq" }] },
  { label: "Our Story", to: "/about", children: [{ label: "The Team", to: "/team" }, { label: "About", to: "/about" }, { label: "Newsletter", to: "/newsletter" }] },
  { label: "Fundraising", to: "/fundraising", children: [{ label: "Donations", to: "/donations" }] },
];

export function SiteHeader() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 border-b border-foreground bg-background px-6 py-4">
      <Link to="/" aria-label="Forma home"><img src={logo.url} alt="Forma" width={364} height={94} className="h-10 w-auto" /></Link>
      <nav className="flex flex-wrap gap-6 text-sm font-semibold uppercase tracking-widest">
        {NAV.map((n) => (
          <div key={n.label} className="group relative">
            <Link to={n.to as "/"} className="flex items-center gap-1 py-1 hover:text-berry">
              {n.label}{n.children && <ChevronDown className="h-3 w-3" />}
            </Link>
            {n.children && (
              <div className="invisible absolute left-0 top-full z-50 min-w-44 border border-foreground bg-background opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {n.children.map((c) => (
                  <Link key={c.label} to={c.to as "/"} className="block px-4 py-3 hover:bg-foreground hover:text-background">{c.label}</Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <Link to="/login" className="flex items-center gap-1 border border-foreground px-3 py-1.5 text-sm font-semibold uppercase hover:bg-foreground hover:text-background"><User className="h-4 w-4" />Login</Link>
        <Link to="/cart" className="relative flex items-center gap-1 bg-foreground px-3 py-1.5 text-sm font-semibold uppercase text-background" aria-label="Cart">
          <ShoppingCart className="h-4 w-4" />Cart
          {count > 0 && <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-berry text-xs text-background">{count}</span>}
        </Link>
      </div>
    </header>
  );
}
