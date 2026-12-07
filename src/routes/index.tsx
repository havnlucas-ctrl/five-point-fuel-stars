import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Star, Zap, Dumbbell, Leaf, Clock, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Lineup } from "@/components/Lineup";
import { HowItWorks } from "@/components/HowItWorks";
import { Reveal } from "@/components/Reveal";
import { SmoothieBlender } from "@/components/SmoothieBlender";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ComboCards } from "@/components/ComboCards";
import { useEffect } from "react";
import hero from "@/assets/forma-performance-stars.jpg";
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
const points = [{ title: "Fuel", icon: Zap, text: "Useful fuel for what’s ahead." }, { title: "Performance", icon: Activity, text: "Support for your next effort." }, { title: "Recovery", icon: Dumbbell, text: "Replenish. Reset. Come back." }, { title: "Vitality", icon: Leaf, text: "Nutrition for everyday life." }, { title: "Ease", icon: Clock, text: "One less thing to think about." }];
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
      <img src={hero} alt="Green, berry, golden and chocolate frozen Forma smoothie stars with real fruit" width={1920} height={1088} fetchPriority="high" className="hero-photo absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="hero-copy site-container relative flex h-full flex-col justify-center py-14 md:py-20">
        <p className="eyebrow hero-enter mb-7 flex items-center gap-2"><Star className="h-3.5 w-3.5" />Frozen performance nutrition</p>
        <h1 className="hero-enter mb-6 font-display text-6xl leading-[1.04] md:text-7xl"><span className="block">Forma.</span><span className="block">Take Shape.</span></h1>
        <p className="hero-enter mb-8 max-w-sm text-lg leading-relaxed text-muted-foreground">Frozen performance smoothies for fuel + recovery. Real ingredients. Ready for your next move.</p>
        <div className="hero-enter flex flex-wrap gap-3"><Button asChild size="lg" className="h-12 gap-6 px-6"><a href="#lineup">Explore Flavors<ArrowRight /></a></Button><Button asChild variant="ghost" className="h-12"><Link to="/how-it-works">How it works<ArrowUpRight /></Link></Button></div>
        <p className="hero-enter mt-10 text-xs text-muted-foreground">for·ma /ˈfɔr.mə/ <em>noun</em> — form, shape, figure.</p>
      </div>
    </section>
    <div className="border-y border-border bg-background"><div className="site-container grid grid-cols-2 gap-y-5 py-6 text-xs font-semibold sm:grid-cols-4">{["Real fruits + vegetables", "Functional nutrition", "PRE fuel + POST recovery", "Just add liquid & blend"].map(text => <div key={text} className="flex items-center justify-center gap-2"><Star className="h-3 w-3 text-muted-foreground" />{text}</div>)}</div></div>
    <Reveal><Lineup /></Reveal>
    <ProductShowcase />
    <SmoothieBlender />
    <Reveal><ComboCards /></Reveal>
    <HowItWorks />
    <section className="section-shell grid items-center gap-12 lg:grid-cols-2">
      <Reveal className="overflow-hidden rounded-lg"><img src={originalStars} alt="Forma green and berry frozen smoothie stars" width={1600} height={1008} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" /></Reveal>
      <Reveal><p className="eyebrow">Our company</p><h2 className="section-title mb-6">Good nutrition.<br />In great shape.</h2><p className="mb-4 leading-relaxed text-muted-foreground">Forma makes pre-blended frozen smoothie stars designed around the two sides of performance: <strong className="text-foreground">fuel before</strong> and <strong className="text-foreground">recovery after.</strong></p><p className="mb-6 leading-relaxed text-muted-foreground">Each five-point star combines real fruits and vegetables with functional nutrition blended throughout. Just add water or milk, blend, and go — no powders to measure, produce to prep, or separate supplement routine.</p><Button asChild variant="outline" className="h-11 gap-6"><Link to="/about">Our Story<ArrowUpRight /></Link></Button></Reveal>
    </section>
    <section className="border-y border-border"><div className="section-shell"><Reveal><p className="eyebrow">Why Forma</p><div className="grid gap-6 md:grid-cols-2"><h2 className="section-title">Two moments.<br />One simple format.</h2><p className="max-w-lg leading-relaxed text-muted-foreground">Built for athletes, gym-goers, college students, and anyone who wants dependable performance nutrition without making a smoothie from scratch.</p></div></Reveal><div className="mt-10 grid gap-5 md:grid-cols-2"><Reveal className="moment-item bg-pre-soft"><Zap className="mb-7 h-6 w-6" /><p className="eyebrow">Before the workout</p><h3 className="mb-3 font-display text-3xl">PRE. Go all in.</h3><p className="mb-5 leading-relaxed text-muted-foreground">Lighter and refreshing. Both PRE flavors share one functional formula, so you choose on taste without sacrificing performance.</p><p className="text-xs font-semibold uppercase tracking-widest">Energy • Hydration • Performance</p></Reveal><Reveal className="moment-item bg-post-soft"><Dumbbell className="mb-7 h-6 w-6" /><p className="eyebrow">After the workout</p><h3 className="mb-3 font-display text-3xl">POST. Build back.</h3><p className="mb-5 leading-relaxed text-muted-foreground">Richer and substantial. Both POST flavors deliver 25 grams of whey isolate protein with organic fruit fiber, carbohydrates, electrolytes, and recovery nutrients.</p><p className="text-xs font-semibold uppercase tracking-widest">Protein • Replenishment • Recovery</p></Reveal></div></div></section>
    <section className="bg-foreground text-background"><div className="section-shell"><Reveal><p className="eyebrow text-background/60">The five points of Forma</p><h2 className="section-title">Purpose in every point.</h2></Reveal><div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-5">{points.map((p, i) => <Reveal key={p.title}><div className="mb-5 flex items-center justify-between border-t border-background/25 pt-4"><p.icon className="h-5 w-5" strokeWidth={1.5} /><span className="text-xs text-background/50">0{i + 1}</span></div><h3 className="mb-3 font-display text-xl">{p.title}</h3><p className="text-sm leading-relaxed text-background/65">{p.text}</p></Reveal>)}</div><p className="mt-12 max-w-2xl text-base leading-relaxed text-background/65">Forma is a frozen performance nutrition system built to make better nutrition simpler, more convenient, and easier to fit into everyday life.</p></div></section>
  </main>;
}
