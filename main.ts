import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Chilli Yogurt Eggs on Toast (8 minutes, serves 1)

Ingredients:
- 150g Greek yogurt
- 1/2 tsp garlic powder
- 1 thick slice bread
- 3 eggs
- 10g butter
- 1 tsp chilli flakes, 1/2 tsp paprika
- Salt and black pepper

Steps:
1. Stir yogurt, garlic powder and a pinch of salt; spread on a plate.
2. Toast bread in a dry pan over medium heat, 1 minute per side, until crisp; lay on the yogurt.
3. Melt butter in the same pan; fry eggs 3 minutes until whites set and yolks stay runny. Season.
4. Slide eggs onto toast. Reheat pan 20 seconds, stir chilli flakes and paprika into the butter, spoon over eggs.
5. Eat at once, breaking yolks into the cool yogurt.

Protein: about 37g (eggs 18g + yogurt 15g + bread 4g).
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
