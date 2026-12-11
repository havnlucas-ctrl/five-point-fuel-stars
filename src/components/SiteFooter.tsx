import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
export function SiteFooter() {
 return <footer className="border-t border-primary-foreground/20 bg-primary text-primary-foreground">
  <div className="section-shell grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr_1.5fr]">
   <div><Link to="/" aria-label="Forma home"><img src="/images/forma-white-logo.png" alt="Forma" width={364} height={94} className="mb-5 h-10 w-auto" /></Link><p className="max-w-xs">Frozen performance smoothies.<br />Fuel before. Recover after.</p><div className="mt-5 flex gap-3"><Button asChild variant="ghost" size="icon"><a href="https://www.instagram.com/fuelbyforma" target="_blank" rel="noopener noreferrer" aria-label="Forma on Instagram" title="Instagram"><Instagram /></a></Button><Button asChild variant="ghost" size="icon"><a href="https://www.tiktok.com/@fuelbyforma" target="_blank" rel="noopener noreferrer" aria-label="Forma on TikTok" title="TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M14 3v12a4 4 0 1 1-4-4v3a1 1 0 1 0 1 1V3h3c0 3 2 5 5 5v3a8 8 0 0 1-5-2" /></svg></a></Button></div></div>
   <nav aria-label="Footer discover" className="flex flex-col items-start gap-3 text-sm"><p className="mb-2 font-semibold">Discover</p><Link to="/blends">Blends</Link><Link to="/how-it-works">How It Works</Link><Link to="/about">Our Story</Link><Link to="/team">The Team</Link></nav>
   <nav aria-label="Footer connect" className="flex flex-col items-start gap-3 text-sm"><p className="mb-2 font-semibold">Connect</p><Link to="/donations">Donations</Link><Link to="/newsletter" className="flex items-center gap-2">Newsletter<ArrowUpRight className="h-3 w-3" /></Link></nav>
   <nav aria-label="Footer customer care" className="flex flex-col items-start gap-3 text-sm"><p className="mb-2 font-semibold">Customer Care</p><Link to="/contact">Contact Us</Link><Link to="/returns">Return &amp; Refund Policy</Link><Link to="/warranty">Product Warranty Policy</Link><Link to="/faq">FAQ</Link><a className="break-all" href="mailto:forma.ca@outlook.com">forma.ca@outlook.com</a></nav>
  </div>
  <div className="site-container flex items-center justify-between border-t border-primary-foreground/20 py-5 text-xs"><span>© Forma</span><span>Take Shape.</span></div>
  <p className="site-container border-t border-primary-foreground/20 pt-6 text-center text-xs leading-relaxed">This Virtual Enterprise online store is for educational purposes only (2025-2026 – Forma)</p>
  <nav aria-label="Legal" className="site-container flex justify-center gap-6 py-6 text-xs"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></nav>
 </footer>;
}
