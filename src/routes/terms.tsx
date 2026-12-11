import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { PolicySection } from "@/components/PolicyPage";
import { legalDate, termsSections } from "@/lib/legal";
const description = "Terms of use for Forma’s educational student entrepreneurship concept, including prototype purchases and ingredient disclaimers.";
export const Route = createFileRoute("/terms")({ head: () => ({ meta: [{ title: "Website Terms of Use — Forma" }, { name: "description", content: description }, { property: "og:title", content: "Website Terms of Use — Forma" }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Terms });
function Terms() { return <div className="legal-page"><Page title="Forma Website Terms of Use"><p className="text-sm text-muted-foreground">Effective Date: {legalDate}</p>{termsSections.map(section => <PolicySection key={section.title} title={section.title}>{section.paragraphs.map(text => <p key={text}>{text}</p>)}</PolicySection>)}</Page></div>; }
