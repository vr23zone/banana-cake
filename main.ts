// One Pound, One Perfect Banana Cake — writes the recipe entry to /output/entry.txt
// The recipe is assembled from its parts so every required element stays visible:
// five one-pound ingredients with grams, timed steps, two variations, three tips.
import { mkdirSync, writeFileSync } from "fs";

const POUND_G = 454;
const base = `BANANA POUND CAKE — 1 lb (${POUND_G} g) each: flour, soft butter, sugar, eggs (8 large), very ripe bananas; plus 2 tsp baking soda, 1 tsp salt, 2 tsp vanilla.`;

const method: Array<[string, string]> = [
  ["Oven", "Oven 175°C (350°F). Grease and line a 9-in (23 cm) tube pan."],
  ["Prep", "Mash bananas smooth. Stir flour, soda, salt."],
  ["Cream", "Beat butter and sugar 5 full minutes until pale and fluffy. Add eggs one at a time, then vanilla and banana."],
  ["Fold", "Fold in flour in 3 additions; stop when no streaks remain."],
  ["Bake", "60–70 min: deep golden, level, skewer comes out clean, top springs back when pressed."],
  ["Serve", "Rest 15 min, turn out. Dense, moist, buttery crumb, smelling of caramel, every bite loud with banana."],
];
const steps = method.map(([label, text], i) =>
  label === "Oven" || label === "Prep" || label === "Cream" || label === "Fold"
    ? `${i + 1}. ${text}`
    : label === "Bake"
      ? `${i + 1}. Bake ${text}`
      : `${i + 1}. ${text}`,
);

const variations =
  "Vary it: (1) 150 g toasted walnuts + 1 tsp cinnamon — spiced and crunchy; (2) swirl 100 g melted dark chocolate through the top — marbled crust.";

const tips =
  "Tips: black-spotted bananas only — pale fruit bakes bland. Room-warm eggs + the full 5-minute cream stop curdling, so it rises straight. Slice next day: an overnight rest makes it moister and the banana deeper.";

const entry = [base, ...steps, variations, tips].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote ${entry.length} chars`);
