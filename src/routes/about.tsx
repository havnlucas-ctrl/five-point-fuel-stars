import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarExplorer } from "@/components/StarExplorer";
import { lineup } from "@/lib/products";
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Forma — Purposeful Nutrition. Simple Routines." }, { name: "description", content: "Meet Forma, a student-led frozen smoothie concept for fuel and recovery, and explore our mission and five brand values." }, { property: "og:title", content: "About Forma — Take Shape" }, { property: "og:description", content: "Two sides of performance. One simple routine. Discover the mission behind Forma." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: AboutPage,
});
function AboutPage() {
 return <main className="about-page">
  <section className="section-shell grid items-center gap-12 lg:grid-cols-2">
   <div className="min-w-0"><p className="eyebrow">About Forma · Take Shape.</p><h1 className="font-display text-5xl leading-tight md:text-7xl">Better Nutrition. Less Complicated.</h1><p className="mt-6 text-lg leading-relaxed text-muted-foreground">At Forma, we believe fueling your body shouldn't require a complicated routine. Frozen smoothie stars bring real fruits, vegetables, and functional nutrition into one convenient format.</p><Button asChild size="lg" className="mt-8 h-auto min-h-12 whitespace-normal"><Link to="/team">Meet the Whole Team!<ArrowUpRight /></Link></Button></div>
   <figure className="about-packaging" aria-label="The four Forma blends">
    <div className="about-packaging-top"><span>Fuel before. Recover after.</span><span aria-hidden="true">01 — 04</span></div>
    <svg className="about-packaging-outline" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3 61 35 96 35 68 56 79 91 50 70 21 91 32 56 4 35 39 35Z" /></svg>
    <div className="about-packaging-grid">{lineup.map((f, i) => <div key={f.slug} className="about-packaging-item" data-flavor={f.slug}>
     <div className="about-packaging-art"><img src={f.img} alt={`${f.name} package`} width={500} height={760} fetchPriority={i === 0 ? "high" : "auto"} /></div>
     <div className="about-packaging-label"><span>{f.type}</span><strong>{f.name}</strong></div>
    </div>)}</div>
    <figcaption>Four blends. One simple format.<span aria-hidden="true">✦</span></figcaption>
   </figure>
  </section>
  <section className="on-dark"><div className="section-shell"><p className="eyebrow">Our mission</p><h2 className="section-title mb-6">Quality meets convenience.</h2><p className="max-w-4xl text-xl leading-relaxed">Forma strives to make fueling before and recovering after any workout effortless by blending organic fruits, vegetables, and functional supplements into frozen smoothie stars, so no one has to choose between nutritional quality and convenience.</p></div></section>
  <section className="section-shell"><h2 className="section-title mb-5">Two Sides of Performance. One Simple Routine.</h2><p className="mb-10 text-lg text-muted-foreground">Your body needs different things at different times. Forma is designed around both.</p><div className="grid gap-10 md:grid-cols-2"><div className="border-t-4 border-energy pt-6"><h3 className="mb-4 font-semibold text-2xl">PRE: Energy &amp; Performance</h3><p className="leading-relaxed text-muted-foreground">Refreshing, fruit-forward smoothies formulated with functional ingredients to support energy, hydration, and performance before you move.</p></div><div className="border-t-4 border-orange pt-6"><h3 className="mb-4 font-semibold text-2xl">POST: Protein &amp; Recovery</h3><p className="leading-relaxed text-muted-foreground">Made for Your Kind of Momentum. Early mornings, long days, tough workouts, and everything in between. Forma makes it easier to work purposeful nutrition into your day without adding another complicated routine. Keep your stars frozen until you're ready. Add water or milk, blend, and enjoy a smoothie without starting from scratch. Less time preparing. More time moving.</p></div></div></section>
  <section className="editorial-band"><div className="section-shell grid gap-8 md:grid-cols-2"><h2 className="section-title">Real Ingredients. Purposeful Nutrition.</h2><p className="text-lg leading-relaxed text-muted-foreground">We bring real fruits and vegetables together with functional nutrition in thoughtfully developed recipes. Every blend has a purpose, whether it's a refreshing start before training or a protein-rich option after. No separate powders to measure. No handful of ingredients to combine. Just one convenient format designed to make your routine simpler.</p></div></section>
  <section className="section-shell"><h2 className="section-title mb-6">A Different Shape for Better Habits.</h2><p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">The five-point star is more than our signature shape. Each point represents a value at the heart of Forma: Fuel. Performance. Recovery. Vitality. Ease. Together, they reflect our belief that nutrition should serve a purpose, fit your life, and be easy to return to every day.</p><StarExplorer /></section>
  <section className="on-dark"><div className="section-shell"><h2 className="section-title mb-6">Take Shape.</h2><p className="max-w-2xl text-xl leading-relaxed">Whatever you're working toward, build your routine around what moves you. FORMA — Frozen smoothies for fuel + recovery.</p><Button asChild variant="secondary" size="lg" className="mt-8"><Link to="/blends">Explore the blends<ArrowUpRight /></Link></Button></div></section>
 </main>;
}
