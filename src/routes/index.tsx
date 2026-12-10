import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Star, Zap, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Lineup } from "@/components/Lineup";
import { HowItWorks } from "@/components/HowItWorks";
import { Reveal } from "@/components/Reveal";
import { ProductShowcase } from "@/components/ProductShowcase";
import { StarExplorer } from "@/components/StarExplorer";
import { ComboCards } from "@/components/ComboCards";
import { useEffect, type MouseEvent } from "react";
import heroAsset from "@/assets/forma-sprint-hero.jpg.asset.json";
import originalStars from "@/assets/hero-stars.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Forma — Take Shape | Frozen Performance Smoothies" },
    { name: "description", content: "Pre-blended frozen smoothie stars for fuel before and recovery after. Discover four real-fruit flavors, just add liquid, blend, and go." },
    { property: "og:title", content: "Forma — Take Shape" },
    { property: "og:description", content: "Frozen performance smoothies. Real ingredients. Fuel before. Recovery after." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Index,
});
function tilt(e: MouseEvent<HTMLElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 8}deg`);
  e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - .5) * -8}deg`);
}
function untilt(e: MouseEvent<HTMLElement>) { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }
function Index() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => document.documentElement.style.setProperty("--hero-y", `${Math.min(window.scrollY, 900) * 0.3}px`)); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return <main>
    <section className="forma-hero relative isolate overflow-hidden">
      <img src={heroAsset.url} alt="Sprinter driving out of the starting blocks with glowing Forma stars" width={1792} height={1008} fetchPriority="high" className="hero-photo absolute inset-0 -z-10 h-full w-full object-cover" />
      {[["8%","62%",34],["40%","18%",22],["52%","80%",18]].map(([l,t,sz]) => <Star key={String(l)} className="hero-star fill-current" style={{ left: String(l), top: String(t), width: Number(sz), height: Number(sz) }} aria-hidden="true" />)}
      <div className="hero-copy site-container relative flex h-full flex-col justify-center py-14 md:py-20">
        <p className="eyebrow hero-enter mb-7 flex items-center gap-2"><Star className="h-3.5 w-3.5" />Frozen performance nutrition</p>
        <h1 className="hero-enter mb-6 font-display text-6xl leading-[1.04] md:text-7xl"><span className="block">Forma.</span><span className="block">Take Shape.</span></h1>
        <p className="hero-enter mb-8 max-w-sm text-lg leading-relaxed text-muted-foreground">Frozen performance smoothies for fuel + recovery. Real ingredients. Ready for your next move.</p>
        <div className="hero-enter flex flex-wrap gap-3"><Button asChild size="lg" className="h-12 gap-6 px-6"><a href="#lineup">Explore Flavors<ArrowRight /></a></Button><Button asChild variant="ghost" className="h-12"><Link to="/how-it-works">How it works<ArrowUpRight /></Link></Button></div>
      </div>
    </section>
    <section className="definition-block" aria-label="What Forma means"><div className="section-shell"><Reveal><p className="definition-word">for·ma</p><p className="definition-phon mt-3">/ˈfɔr.mə/ <em className="font-normal">noun</em></p><p className="definition-meaning mt-6">form, shape, figure. <em>Take shape.</em></p></Reveal></div></section>
    <div className="border-y border-border bg-primary text-primary-foreground"><div className="site-container grid grid-cols-2 gap-y-5 py-6 text-sm font-semibold sm:grid-cols-4">{["Real fruits + vegetables", "Functional nutrition", "PRE fuel + POST recovery", "Just add liquid & blend"].map(text => <div key={text} className="flex items-center justify-center gap-2"><Star className="h-4 w-4 fill-current text-gold" />{text}</div>)}</div></div>
    <Reveal><Lineup /></Reveal>
    <ProductShowcase />
    <Reveal><ComboCards /></Reveal>
    <HowItWorks />
    <section className="section-shell grid items-center gap-12 lg:grid-cols-2">
      <Reveal className="overflow-hidden rounded-lg"><img src={originalStars} alt="Forma green and berry frozen smoothie stars" width={1600} height={1008} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" /></Reveal>
      <Reveal><p className="eyebrow">Our company</p><h2 className="section-title mb-6">Good nutrition.<br />In great shape.</h2><p className="mb-4 leading-relaxed text-muted-foreground">Forma makes pre-blended frozen smoothie stars designed around the two sides of performance: <strong className="text-foreground">fuel before</strong> and <strong className="text-foreground">recovery after.</strong></p><p className="mb-6 leading-relaxed text-muted-foreground">Each five-point star combines real fruits and vegetables with functional nutrition blended throughout. Just add water or milk, blend, and go — no powders to measure, produce to prep, or separate supplement routine.</p><Button asChild variant="outline" className="h-11 gap-6"><Link to="/about">Our Story<ArrowUpRight /></Link></Button></Reveal>
    </section>
    <section className="moments on-dark"><span className="moments-ring" style={{ width: 520, height: 520, right: -160, top: -200 }} aria-hidden="true" /><span className="moments-ring" style={{ width: 300, height: 300, left: -120, bottom: -100 }} aria-hidden="true" /><div className="section-shell relative"><Reveal><p className="eyebrow">Why Forma</p><div className="grid gap-6 md:grid-cols-2"><h2 className="section-title">Two moments.<br />One simple format.</h2><p className="max-w-lg text-lg leading-relaxed text-muted-foreground">Built for athletes, gym-goers, college students, and anyone who wants dependable performance nutrition without making a smoothie from scratch.</p></div></Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Reveal><article className="moment-card moment-pre" onMouseMove={tilt} onMouseLeave={untilt}><span className="moment-big" aria-hidden="true">PRE</span><Zap className="mb-7 h-10 w-10" /><p className="mb-2 text-sm font-semibold uppercase tracking-widest">Before the workout</p><h3 className="mb-4 font-display text-4xl md:text-5xl">PRE. Go all in.</h3><p className="mb-6 max-w-md text-lg leading-relaxed">Lighter and refreshing. Both PRE flavors share one functional formula, so you choose on taste without sacrificing performance.</p><div>{["Energy", "Hydration", "Performance"].map(t => <span key={t} className="moment-chip">{t}</span>)}</div></article></Reveal>
        <Reveal><article className="moment-card moment-post" onMouseMove={tilt} onMouseLeave={untilt}><span className="moment-big" aria-hidden="true">POST</span><Dumbbell className="mb-7 h-10 w-10" /><p className="mb-2 text-sm font-semibold uppercase tracking-widest">After the workout</p><h3 className="mb-4 font-display text-4xl md:text-5xl">POST. Build back.</h3><p className="mb-6 max-w-md text-lg leading-relaxed">Richer and substantial, with whey protein, coconut water electrolytes and real-fruit carbohydrates to help you replenish.</p><div>{["Protein", "Replenishment", "Recovery"].map(t => <span key={t} className="moment-chip">{t}</span>)}</div></article></Reveal>
      </div></div></section>
    <section className="star-section"><div className="section-shell"><Reveal><p className="eyebrow">The five points of Forma</p></Reveal><StarExplorer /></div></section>
  </main>;
}
