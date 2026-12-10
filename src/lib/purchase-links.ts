const purchaseLinks: Readonly<Record<string, string>> = {
  "green-power:10-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/green-power-10-pack-01/",
  "green-power:24-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/green-power-24-pack-02/",
  "berry-boost:10-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-boost-10-pack-03/",
  "berry-boost:24-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-boost-24-pack-04/",
  "chocolate-strawberry:10-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/chocolate-strawberry-10-pack-05/",
  "chocolate-strawberry:24-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/chocolate-strawberry-24-pack-06/",
  "golden-recovery:10-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/golden-recovery-10-pack-07/",
  "golden-recovery:24-pack": "https://portal.veinternational.org/buybuttons/us0110780/btn/golden-recovery-24-pack-08/",
  "green-and-gold:24-combo": "https://portal.veinternational.org/buybuttons/us0110780/btn/green-gold-24-combo-09/",
  "green-and-gold:36-combo": "https://portal.veinternational.org/buybuttons/us0110780/btn/green-gold-36-combo-10/",
  "green-and-gold:6-month": "https://portal.veinternational.org/buybuttons/us0110780/btn/green-gold-6-month-plan-208-stars-11/",
  "green-and-gold:12-month": "https://portal.veinternational.org/buybuttons/us0110780/btn/green-gold-12-month-plan-416-stars-12/",
  "berry-and-choc:24-combo": "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-chocolate-24-combo-13/",
  "berry-and-choc:36-combo": "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-chocolate-36-combo-14/",
  "berry-and-choc:6-month": "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-chocolate-6-month-plan-208-stars-15/",
  "berry-and-choc:12-month": "https://portal.veinternational.org/buybuttons/us0110780/btn/berry-chocolate-12-month-plan-416-stars-16/",
};

export function purchaseUrl(slug: string, optionId: string): string | undefined {
  return purchaseLinks[`${slug}:${optionId}`];
}
