import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Indonesia in One Line ($2, gate 1-280 chars): Ijen's blue fire is real - sulfur miners at the Ijen crater in East Java carry 70-90 kg loads; "Slamet" is a common Javanese name. First-person witness voice, two beats (scene -> missed flight), kicker 7 words. Entry verified 170 chars (60.7% of the 280 cap) by check-draft.py static + --run; the draft keeps the count at 70 kilos, the low end of the real 70-90 kg range, so the absurdity stays countable and true.
const entry = "Indonesia at 2 a.m.: blue fire in the Ijen crater, a miner named Slamet hauling 70 kilos of sulfur, and coffee that tastes like smoke. I missed my flight home on purpose.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
