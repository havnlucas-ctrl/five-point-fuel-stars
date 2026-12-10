import { lineup } from "./products";

export const pouchStars: Record<string, string> = {
  "green-power": "/images/forma-green-power-star.png",
  "berry-boost": "/images/forma-berry-boost-star.png",
  "golden-recovery": "/images/forma-golden-recovery-star.png",
  "chocolate-strawberry": "/images/forma-chocolate-strawberry-star.png",
};

export function starForPouch(src: string) {
  const flavor = lineup.find(product => product.img === src);
  return flavor ? pouchStars[flavor.slug] : undefined;
}