import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { CareLinks, PolicySection as S } from "@/components/PolicyPage";

const d = "How FORMA handles damaged, thawed or incorrect orders, return authorizations, refunds and store credit.";
export const Route = createFileRoute("/returns")({
  head: () => ({ meta: [{ title: "Return & Refund Policy — Forma" }, { name: "description", content: d }, { property: "og:title", content: "Return & Refund Policy — Forma" }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Page title="Return & Refund Policy"><CareLinks />
    <S title="Overview & Quality Assurance"><p>At FORMA, we stand behind the performance, convenience, and freshness of our frozen smoothie stars. Because our products are perishable frozen food items designed around functional fuel and recovery, safety and cold-chain integrity are our highest priorities. If your order does not arrive in optimal condition or fails to meet your expectations, our Customer Care team is here to make it right.</p></S>
    <S title="Return & Reporting Timeframe"><p>Issues involving damage, thawing, or order discrepancies must be reported within <strong>14 calendar days of delivery</strong>.</p></S>
    <S title="Return Authorization & Verification"><p>Customers must provide proof of purchase, such as a receipt, digital invoice, or order confirmation number.</p><p>All mail-in items or refund claims require a <strong>Return Authorization (RA) number</strong>.</p><p>Customers can request an RA by emailing <a className="font-semibold text-foreground underline" href="mailto:forma.ca@outlook.com">forma.ca@outlook.com</a> or submitting a claim through the online portal. They should provide their order number and reason for the return.</p></S>
    <S title="Perishable Product Returns"><p>Customers do not need to ship thawed or damaged frozen smoothie stars back to the facility. Photo verification of the damaged or thawed shipping container, along with the RA request, is sufficient for processing.</p></S>
    <S title="Shipping & Handling"><ul><li><strong>In-store or event returns:</strong> Order issues may be resolved in person at a FORMA pop-up or retail booth with proof of purchase.</li><li><strong>Defective or merchant error:</strong> If a shipment arrives defrosted or damaged, FORMA will issue a replacement shipment at no cost.</li></ul></S>
    <S title="Refund & Credit Procedures"><p>Requests will be reviewed within <strong>24–48 hours</strong>.</p><ul><li><strong>Monetary refunds:</strong> Credit will be issued to the original payment method within 3–5 business days.</li><li><strong>FORMA store credit:</strong> Customers can choose immediate store credit with an additional 5% bonus credit toward their next purchase.</li><li><strong>Immediate replacement:</strong> Spoiled or incorrect items will receive a replacement pack via expedited cold-freight shipping at no extra fee.</li></ul></S>
  </Page>,
});
