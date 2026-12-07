import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { CareLinks, PolicySection as S } from "@/components/PolicyPage";

const d = "FORMA's freshness and delivery warranty, coverage timeframes, remedies, exclusions and how to submit a claim.";
export const Route = createFileRoute("/warranty")({
  head: () => ({ meta: [{ title: "Product Warranty Policy — Forma" }, { name: "description", content: d }, { property: "og:title", content: "Product Warranty Policy — Forma" }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Page title="Product Warranty Policy"><CareLinks />
    <p>FORMA products are engineered to support an active lifestyle without compromise.</p>
    <S title="Express Freshness & Delivery Warranty"><p>FORMA guarantees that frozen products will arrive completely frozen, fully intact, and free from manufacturing or packaging defects.</p></S>
    <S title="Implied Warranty"><p>FORMA guarantees that products delivered are wholesome, unadulterated, accurately labeled with functional ingredient dosages, and fit for human consumption, subject to applicable laws.</p></S>
    <S title="Warranty Timeframe"><p><strong>Frozen Smoothie Stars:</strong> Covered through the printed shelf-life expiration date on the package, or up to 30 days post-delivery when stored continuously at frozen temperatures (0°F / -18°C or below).</p><p><strong>Hardware & Accessories:</strong> Covered under a one-year limited express warranty from the original purchase date.</p></S>
    <S title="Warranty Remedies"><p>If a product is verified as defective, contaminated, mislabeled, or physically compromised during the coverage period, FORMA will:</p><ol><li>Replace the affected item or batch at no charge.</li><li>Issue a full monetary refund or store credit for the item cost if a replacement is unavailable.</li></ol></S>
    <S title="How to Submit a Warranty Claim"><ol><li>Have the order confirmation, receipt, or package lot/expiration code ready.</li><li>Contact <a className="font-semibold text-foreground underline" href="mailto:forma.ca@outlook.com">forma.ca@outlook.com</a> or the support line with details and clear images of the issue.</li><li>Claims will be processed within two business days.</li></ol></S>
    <S title="Warranty Exclusions"><ul><li>Spoilage or thawing caused by improper customer storage after delivery.</li><li>Damage caused by misuse, alteration, or combining the product with non-intended appliances.</li><li>Personal flavor preferences when the product meets all quality and safety specifications.</li></ul></S>
    <S title="Compliance"><p>FORMA complies with applicable state and federal regulatory standards governing food production, consumer safety, and warranty disclosures. Rights under implied warranties may vary depending on state regulations.</p></S>
  </Page>,
});
