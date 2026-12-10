import { Button, type ButtonProps } from "@/components/ui/button";
import { purchaseUrl } from "@/lib/purchase-links";

type PurchaseButtonProps = Pick<ButtonProps, "children" | "className" | "size" | "variant"> & {
  slug: string;
  optionId: string;
};

export function PurchaseButton({ slug, optionId, children, ...props }: PurchaseButtonProps) {
  const href = purchaseUrl(slug, optionId);
  if (!href) return <Button {...props} disabled title="Purchase link not available yet">{children}</Button>;
  return <Button {...props} asChild><a href={href}>{children}</a></Button>;
}