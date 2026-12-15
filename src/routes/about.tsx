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
    <section className="section-shell about-intro">
      <div className="about-intro-copy">
        <p className="eyebrow">About Forma · Take Shape.</p>
        <h1 className="font-display">Better Nutrition. Less Complicated.</h1>
        <p className="about-copy">At Forma, we believe fueling your body shouldn't require a complicated routine. Frozen smoothie stars bring real fruits, vegetables, and functional nutrition into one convenient format.</p>
        <Button asChild size="lg" className="mt-7 h-auto min-h-12 whitespace-normal"><Link to="/team">Meet the Whole Team!<ArrowUpRight /></Link></Button>
      </div>
      <figure className="about-packaging" aria-label="The four Forma blends">
        <div className="about-packaging-grid">{lineup.map((f, i) => <div key={f.slug} className="about-packaging-item">
          <div className="about-packaging-art"><img src={f.img} alt={`${f.name} package`} width={500} height={760} fetchPriority={i === 0 ? "high" : "auto"} /></div>
        </div>)}</div>
      </figure>
    </section>

    <section className="on-dark about-mission">
      <div className="section-shell about-editorial">
        <div><p className="eyebrow">Our mission</p><h2 className="section-title">Quality meets convenience.</h2></div>
        <p className="about-copy">Forma strives to make fueling before and recovering after any workout effortless by blending organic fruits, vegetables, and functional supplements into frozen smoothie stars, so no one has to choose between nutritional quality and convenience.</p>
      </div>
    </section>

    <section className="section-shell about-routine">
      <div className="about-section-heading">
        <h2 className="section-title">Two Sides of Performance. One Simple Routine.</h2>
        <p className="about-copy">Your body needs different things at different times. Forma is designed around both.</p>
      </div>
      <div className="about-moments">
        <div className="about-moment about-moment-pre">
          <h3>PRE: Energy &amp; Performance</h3>
          <p className="about-copy">Refreshing, fruit-forward smoothies formulated with functional ingredients to support energy, hydration, and performance before you move.</p>
        </div>
        <div className="about-moment about-moment-post">
          <h3>POST: Protein &amp; Recovery</h3>
          <p className="about-copy">Made for Your Kind of Momentum. Early mornings, long days, tough workouts, and everything in between. Forma makes it easier to work purposeful nutrition into your day without adding another complicated routine.</p>
          <p className="about-copy">Keep your stars frozen until you're ready. Add water or milk, blend, and enjoy a smoothie without starting from scratch. Less time preparing. More time moving.</p>
        </div>
      </div>
    </section>

    <section className="section-shell about-editorial about-ingredients">
      <h2 className="section-title">Real Ingredients. Purposeful Nutrition.</h2>
      <div>
        <p className="about-copy">We bring real fruits and vegetables together with functional nutrition in thoughtfully developed recipes. Every blend has a purpose, whether it's a refreshing start before training or a protein-rich option after.</p>
        <p className="about-copy">No separate powders to measure. No handful of ingredients to combine. Just one convenient format designed to make your routine simpler.</p>
      </div>
    </section>

    <section className="section-shell about-values">
      <div className="about-editorial">
        <h2 className="section-title">A Different Shape for Better Habits.</h2>
        <p className="about-copy">The five-point star is more than our signature shape. Each point represents a value at the heart of Forma: Fuel. Performance. Recovery. Vitality. Ease. Together, they reflect our belief that nutrition should serve a purpose, fit your life, and be easy to return to every day.</p>
      </div>
      <StarExplorer />
    </section>

    <section className="section-shell about-closing">
      <div><h2 className="section-title">Take Shape.</h2><p className="about-copy">Whatever you're working toward, build your routine around what moves you. FORMA — Frozen smoothies for fuel + recovery.</p></div>
      <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal"><Link to="/blends">Explore the blends<ArrowUpRight /></Link></Button>
    </section>
  </main>;
}
