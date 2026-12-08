import { createFileRoute } from "@tanstack/react-router";
import { team } from "@/lib/team";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [
    { title: "The Team — Forma" }, { name: "description", content: "Meet the departments and people behind Forma." },
    { property: "og:title", content: "The Team — Forma" }, { property: "og:description", content: "Meet the departments and people behind Forma." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TeamPage,
});

const isLead = (title: string) => /Chief|Vice President|Director/.test(title);

function TeamPage() {
  return <main>
    <section className="border-b border-border bg-muted"><div className="section-shell"><p className="eyebrow">Our Story</p><h1 className="font-display text-5xl leading-tight md:text-7xl">The Team</h1><p className="mt-5 max-w-xl text-muted-foreground">The people building Forma, organized by department.</p></div></section>
    <section className="section-shell space-y-12">{team.map(d => <div key={d.department} className="team-dept">
      <h2 className="font-display text-2xl">{d.department}</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{d.members.map(m => <li key={m.name} className={isLead(m.title) ? "team-member is-lead" : "team-member"}><span className="block font-semibold">{m.name}</span><span className="text-sm text-muted-foreground">{m.title}</span></li>)}</ul>
    </div>)}</section>
  </main>;
}
