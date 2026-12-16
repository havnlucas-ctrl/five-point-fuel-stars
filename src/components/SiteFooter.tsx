import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
export function SiteFooter() {
 return <footer className="site-footer">
  <div className="site-container footer-main">
   <div className="footer-brand"><Link to="/" aria-label="Forma home"><img src="/images/forma-white-logo.png" alt="Forma" width={364} height={94} className="h-10 w-auto" loading="lazy" /></Link><p>Frozen performance smoothies.<br />Fuel before. Recover after.</p><a className="footer-email" href="mailto:forma.ca@outlook.com">forma.ca@outlook.com</a><div className="footer-socials"><a href="https://www.instagram.com/fuelbyforma" target="_blank" rel="noopener noreferrer" aria-label="Forma on Instagram" title="Instagram"><Instagram /></a><a href="https://www.tiktok.com/@fuelbyforma" target="_blank" rel="noopener noreferrer" aria-label="Forma on TikTok" title="TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M14 3v12a4 4 0 1 1-4-4v3a1 1 0 1 0 1 1V3h3c0 3 2 5 5 5v3a8 8 0 0 1-5-2" /></svg></a></div></div>
   <div className="footer-navigation">
    <nav aria-label="Footer discover"><p>Discover</p><Link to="/blends">Blends</Link><Link to="/how-it-works">How It Works</Link><Link to="/about">Our Story</Link><Link to="/team">The Team</Link></nav>
    <nav aria-label="Footer connect"><p>Connect</p><Link to="/donations">Donations</Link><Link to="/newsletter">Newsletter</Link></nav>
    <nav aria-label="Footer customer care"><p>Customer Care</p><Link to="/contact">Contact Us</Link><Link to="/returns">Return &amp; Refund Policy</Link><Link to="/warranty">Product Warranty Policy</Link><Link to="/faq">FAQ</Link></nav>
   </div>
  </div>
  <div className="site-container footer-bottom"><div className="footer-meta"><span>© Forma · Take Shape.</span><nav aria-label="Legal"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></nav></div><p>Disclaimer: This Virtual Enterprise online store is for educational purposes only (2025-2026 – Forma).</p></div>
 </footer>;
}
