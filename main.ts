// thinking: The joke needs a tiny, innocent mission that escalates instantly.
// thinking: A specific time and one sip of water make the betrayal feel real.
// thinking: Cold pizza plus the raccoon image gives the punchline a visual twist:
// thinking: he is not just snacking, he looks guilty stealing from his own home.
// thinking_revised: Keep the line lean; the water-to-pizza jump carries the joke without extra setup.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I opened the fridge at 12:07 for one sip of water and emerged holding cold pizza like a raccoon caught shoplifting from its own house.";

if (entry.length > 280) {
  throw new Error(`Entry is ${entry.length} characters; maximum is 280.`);
}
const sentenceEndings = entry.match(/[.!?](?=\s|$)/g) ?? [];
if (sentenceEndings.length !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence.");
}
if (entry.includes("\n")) {
  throw new Error("Entry must be one line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
