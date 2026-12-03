// Miso-butter fried rice with a crispy crust — writes the recipe to entry.txt.
// Node 22+, standard library only. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `MISO-BUTTER CRISPY-CRUST FRIED RICE (serves 2)

SAUCE: 1 tbsp white miso, 1 tbsp soy, 1 tsp oyster sauce, 1 tsp Shaoxing, 1/2 tsp sugar, 1/2 tsp sesame oil.
PROTEIN: 150 g diced chicken thigh.
VEG: 100 g peas and carrots, 3 spring onions.
EGG: 2 eggs, beaten.
AROMATICS: 3 garlic cloves, 1 tbsp ginger, 1 tbsp butter.
RICE: 3 cups cold day-old rice.

1. Wok HIGH till smoking. Melt butter; fry garlic, ginger 30 sec.
2. Chicken 2 min HIGH till browned. Push aside; scramble eggs 45 sec; remove.
3. Rice in, press flat, DON'T TOUCH 90 sec HIGH - crust forms.
4. Break crust; sauce round wok edge; veg in; toss 2 min HIGH.
5. Chicken and egg back; spring onions in; toss 30 sec. Serve.

VARIATIONS: (1) Prawn & chilli: 150 g prawns + 1 tsp chilli flakes. (2) Kimchi melt: 100 g kimchi for the peas, cheddar on top.

TIPS: (1) Cold day-old rice only - warm rice clumps. (2) Leave the crust alone - that is the smoky wok hei. (3) Sauce on the hot wok edge, never the rice, so it caramelises, not soaks.

`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
