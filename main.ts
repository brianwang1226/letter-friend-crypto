// Letter a friend needs after their first crypto mistake.
// Writes a short, honest letter to /output/entry.txt.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Hey. I know that feeling, watching the number fall all afternoon, refreshing like the screen owes you an apology. Your cousin wasn't lying to you. He wanted it to be true as badly as you did. Keep one thing: never invest money you need back. Rent money is rent, not a bet. You didn't lose because you're stupid. You lost because you trusted someone you love. That part of you is fine. Next time, only risk what you can watch go to zero and still sleep.";

const OUTPUT_FILENAME = "entry.txt";
const GATE_MIN = 1;
const GATE_MAX = 700;

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
writeFileSync(join(outDir, OUTPUT_FILENAME), ENTRY);
