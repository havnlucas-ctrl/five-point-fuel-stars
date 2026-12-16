import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarExplorer } from "@/components/StarExplorer";
import { MomentCards, PackagingStack, QualityPillars } from "@/components/AboutInteractive";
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
      <PackagingStack />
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
      <MomentCards />
    </section>

    <section className="section-shell about-editorial about-momentum">
      <h2 className="section-title">Made for Your Kind of Momentum.</h2>
      <p className="about-copy">Early mornings, long days, tough workouts, and everything in between. Forma makes it easier to work purposeful nutrition into your day without adding another complicated routine.</p>
    </section>

    <section className="section-shell about-editorial about-ingredients">
      <div><h2 className="section-title">Real Ingredients. Purposeful Nutrition.</h2><p className="about-copy about-pillars-hint">Open each pillar to see what goes into every star.</p></div>
      <QualityPillars />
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
