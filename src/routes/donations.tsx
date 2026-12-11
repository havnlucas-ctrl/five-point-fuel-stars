import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Check, QrCode, Globe, FileText } from "lucide-react";

export const Route = createFileRoute("/donations")({
  head: () => ({ meta: [
    { title: "Donations & Sponsorship — Forma" }, { name: "description", content: "Sponsor the RUHS Business Entrepreneurship 2 capstone class behind Forma. Bronze, Silver, Gold and Platinum sponsorship levels." },
    { property: "og:title", content: "Donations & Sponsorship — Forma" }, { property: "og:description", content: "Invest in the next generation. Make an impact today." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DonationsPage,
});

const tiers = [
  { name: "Bronze", range: "$100–$499", inherit: null, perks: ["Company name listed on our official website.", "Recognition as an official program supporter."] },
  { name: "Silver", range: "$500–$999", inherit: "Bronze", perks: ["Your business card featured in event publicity.", "Dedicated social media shout-out."] },
  { name: "Gold", range: "$1,000–$4,999", inherit: "Silver", perks: ["Half-page ad in our printed program materials.", "Featured Sponsor recognition at events."] },
  { name: "Platinum", range: "$5,000+", inherit: "Gold", perks: ["Full-page ad in our printed program materials.", "Official Title Sponsor status.", "Logo/name featured on program merchandise."] },
];

function DonationsPage() {
  return <main>
    <section className="donate-hero on-dark"><div className="section-shell max-w-4xl"><p className="eyebrow">Donations & sponsorship</p><h1 className="font-display text-5xl leading-tight md:text-6xl">Invest in the Next Generation. Make an Impact Today.</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground"><p>As the capstone course of the RUHS business pathway, Business Entrepreneurship 2 takes learning far beyond the classroom. Together, our entire class builds, manages, and operates a real student-run business—competing at trade shows and traveling to business competitions throughout the year.</p><p>Your sponsorship directly funds the travel, materials, and real-world opportunities that turn our classroom concepts into genuine entrepreneurial experience.</p></div></div></section>
    <section className="tiers-band" aria-labelledby="tiers"><div className="section-shell"><p className="eyebrow">Choose your impact</p><h2 id="tiers" className="section-title mb-10">Sponsorship Levels</h2>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{tiers.map(t => <article key={t.name} className={`tier-card lift tier-${t.name.toLowerCase()}`}>
        {t.name === "Platinum" && <span className="tier-badge">Title Sponsor</span>}
        <p className="text-xs font-semibold uppercase tracking-widest opacity-80">{t.name}</p><p className="mb-6 mt-2 font-display text-3xl">{t.range}</p>
        <ul className="space-y-3 text-sm">{t.inherit && <li className="font-semibold">All {t.inherit} benefits, plus:</li>}{t.perks.map(p => <li key={p} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" />{p}</li>)}</ul>
      </article>)}</div>
    </div></section>
    <section className="on-dark"><div className="section-shell"><Reveal><p className="eyebrow">Your impact</p><h2 className="section-title mb-4">Every level takes us further.</h2><p className="mb-10 max-w-xl text-lg text-muted-foreground">Each tier builds on the one before it, adding more recognition and powering more of the class's year.</p>
      <div className="space-y-6">{tiers.map((t, i) => <div key={t.name}><div className="mb-2 flex justify-between font-semibold"><span>{t.name}</span><span className="text-muted-foreground">{t.range}</span></div><div className="impact-track"><div className="impact-fill" style={{ ["--fill" as string]: `${(i + 1) * 25}%` }} /></div></div>)}</div>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">{["Travel to business competitions", "Trade show materials", "Real-world opportunities"].map(x => <div key={x} className="lift rounded-2xl border-2 border-gold p-5 font-display text-xl">{x}</div>)}</div></Reveal></div></section>
    <section className="donate-band"><div className="section-shell"><h2 className="section-title partner-title mb-10">Ready to Partner With Us?</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="donate-card lift"><QrCode className="mb-4 h-6 w-6" /><h3 className="mb-2 font-display text-xl">Scan the QR Code</h3><p className="mb-5 text-sm text-muted-foreground">Scan to donate instantly online.</p><div className="qr-slot" role="img" aria-label="QR code coming soon">QR code coming soon</div></div>
        <div className="donate-card lift"><Globe className="mb-4 h-6 w-6" /><h3 className="mb-2 font-display text-xl">Donate Online</h3><p className="text-sm leading-relaxed text-muted-foreground">Visit the RUHS ASB website, select <strong className="text-foreground">"Business Entrepreneurship 2 Capstone Class,"</strong> and enter the student's name.</p></div>
        <div className="donate-card lift"><FileText className="mb-4 h-6 w-6" /><h3 className="mb-2 font-display text-xl">Donate by Check</h3><p className="text-sm leading-relaxed text-muted-foreground">Make checks payable to <strong className="text-foreground">"RUHS Business 2 Class."</strong></p></div>
      </div></div></section>
  </main>;
}
