// One Pan, One Perfect Omelette — writes one complete omelette recipe to
// /output/entry.txt. The gate accepts UTF-8 text of 1 to 1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: a three-egg classic built on the drag-and-tilt technique, with
// exact amounts, a time and a heat level in every step, two variations and
// three tips — all inside the 1000-character gate.
const RECIPE = [
  "ONE-PAN OMELETTE (serves 1)",
  "You need: 3 eggs, 1 tbsp milk, 1/4 tsp salt, a pinch of pepper, 1 tsp butter, 1 tsp oil, 30g cheddar, 2 tbsp bell pepper, 1 tbsp spring onion.",
  "1. Whisk eggs, milk, salt and pepper 30 seconds until streak-free.",
  "2. Heat a 20cm non-stick pan on medium for 1 minute; add oil and butter, swirl 30 seconds until foaming.",
  "3. Pour in eggs; wait 10 seconds, then pull a spatula edge-to-centre 4 times, tilting the pan so runny egg fills the gaps, 40 seconds in all.",
  "4. At 1 minute, top still glossy and wet, scatter cheddar, pepper and spring onion over one half.",
  "5. Fold in half, cook 30 seconds more, slide onto a warm plate; rest 1 minute.",
  "Variations: 1) Mushroom-spinach: 40g sauteed mushrooms plus a handful of spinach. 2) Fiery sambal: 1 tsp sambal in the eggs, 20g feta instead of cheddar.",
  "Tips: 1) Room-temp eggs whisk fluffier. 2) Medium heat max: fierce heat makes eggs rubbery. 3) Pull off while the top still glistens; carryover heat finishes it golden, never brown.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars`);
