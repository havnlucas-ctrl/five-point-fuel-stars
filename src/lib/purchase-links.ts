const purchaseLinks: Readonly<Record<string, string>> = {
  "green-power:10-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/green-power-10-pack-01/",
};

export function purchaseUrl(slug: string, optionId: string): string | undefined {
  return purchaseLinks[`${slug}:${optionId}`];
}