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

const palette = [
  { dept: "var(--energy)", on: "var(--primary-foreground)" },
  { dept: "var(--orange)", on: "var(--primary)" },
  { dept: "var(--gold)", on: "var(--primary)", ink: "var(--cocoa)" },
  { dept: "var(--primary)", on: "var(--primary-foreground)" },
  { dept: "var(--cocoa)", on: "var(--primary-foreground)" },
];
const initials = (n: string) => n.split(" ").map(w => w[0] ?? "").join("").slice(0, 2);
const isLead = (title: string) => /Chief|Vice President|Director/.test(title);

function TeamPage() {
  return <main>
    <section className="team-hero on-dark"><div className="section-shell"><p className="eyebrow">Our Story</p><h1 className="font-display text-5xl leading-tight md:text-7xl">35 minds. One clean blend.</h1><p className="mt-5 max-w-3xl text-muted-foreground">Meet the Forma crew—a student-led startup by Redondo Union High School entrepreneurs. Across eight specialized teams, we’re taking healthy habits from a classroom brainstorm to your freezer. From recipe formulation to brand design, every student listed below brings their own spark to Forma. Departments reflect the roles provided by our team.</p></div></section>
    <section className="team-band"><div className="section-shell space-y-12">{team.map((d, i) => { const c = palette[i % palette.length] ?? { dept: "var(--primary)", on: "var(--primary-foreground)" }; return <div key={d.department} className="team-dept" style={{ ["--dept" as string]: c.dept, ["--dept-on" as string]: c.on, ["--dept-ink" as string]: c.ink ?? c.dept }}>
      <h2 className="font-display text-2xl">{d.department}</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{d.members.map(m => <li key={m.name} tabIndex={0} className={isLead(m.title) ? "team-member is-lead" : "team-member"}><span className="team-avatar" aria-hidden="true">{initials(m.name)}</span><span className="block font-semibold">{m.name}{isLead(m.title) && <span className="team-lead-badge">Lead</span>}</span><span className="text-sm text-muted-foreground">{m.title}</span><span className="team-reveal"><span>{d.department} · Forma</span></span></li>)}</ul>
    </div>; })}</div></section>
  </main>;
}
