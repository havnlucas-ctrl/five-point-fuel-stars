import greenImg from "@/assets/forma-green-power.png.asset.json";
import berryImg from "@/assets/forma-berry-boost.png.asset.json";
import goldImg from "@/assets/forma-golden-recovery.png.asset.json";
import cocoaImg from "@/assets/forma-chocolate-repair.png.asset.json";

const PRE_FX = ["Caffeine", "Beta-alanine", "Sodium + potassium electrolytes", "Citrulline", "Real-fruit carbohydrates", "L-theanine"];
const POST_FX = ["25 g whey isolate protein", "Organic-fruit fiber", "Sodium + potassium electrolytes", "Magnesium"];

export const lineup = [
  { name: "Green Power", img: greenImg.url, type: "PRE", color: "bg-green text-foreground", fruits: "Green Apple • Pineapple • Kiwi • Lime • Spinach", desc: "Crisp and refreshing, led by green apple, softened by pineapple sweetness, with kiwi for depth and a clean lime finish.", fx: PRE_FX, tags: "Energy • Hydration • Performance" },
  { name: "Berry Boost", img: berryImg.url, type: "PRE", color: "bg-berry text-background", fruits: "Strawberry • Raspberry • Blueberry • Blackberry", desc: "Strawberry-forward and familiar. Raspberry brightens, blueberry deepens, blackberry bites. Same PRE system as Green Power — choose by flavor, not intensity.", fx: PRE_FX, tags: "Energy • Hydration • Performance" },
  { name: "Golden Recovery", img: goldImg.url, type: "POST", color: "bg-gold text-foreground", fruits: "Peach • Mango • Pineapple • Orange", desc: "Smooth and peach-forward, with mango for body, pineapple for brightness, and orange for a fresh citrus finish.", fx: POST_FX, tags: "Protein • Replenishment • Recovery" },
  { name: "Chocolate Repair", img: cocoaImg.url, type: "POST", color: "bg-cocoa text-background", fruits: "Cocoa • Sweet Dark Cherry • Vanilla", desc: "Rich chocolate leads, sweet dark cherry emerges underneath, and a touch of vanilla smooths the finish.", fx: POST_FX, tags: "Protein • Replenishment • Recovery" },
];

