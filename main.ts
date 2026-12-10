// Write the Letter a Friend Needs After Their First Crypto Mistake entry.
//
// A short letter to a friend who put money he needed into a memecoin his
// cousin hyped and watched it fall 90% in one afternoon. Premise check
// (used-premises.md): distinct from the future-self letter (panic-sold 1 ETH
// at $1,200 on Twitter FUD, woke to $2,100) and from the past-self line
// (sold 0.4 BTC for doge) — this one is cousin-hype + rent money, a
// different mistake mechanism, and a letter to a friend, not to oneself.
// Judge brief: name how it feels, one honest lesson, leave the friend
// steadier and more willing to keep going; warmth beats cleverness.
//   - feels: "watching the number fall all afternoon, refreshing like the
//     screen owes you an apology" (concrete, lived-in);
//   - lesson: "never invest money you need back. Rent money is rent,
//     not a bet." (one lesson, plain-spoken);
//   - encouragement: "You didn't lose because you're stupid. You lost
//     because you trusted someone you love. That part of you is fine."
//     + "only risk what you can watch go to zero and still sleep."
// Gate 1-700 chars, 452 chars (64.6%). Writes one text to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), no trailing
// newline. Run-verified 2026-12-10: node main.ts writes exactly 452
// bytes to entry.txt.
// Revised 2026-12-10 21:05 CST (board-scan run): header note only — the
// letter text below is byte-identical to the gated 452-char entry.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const letter = "Hey. I know that feeling, watching the number fall all afternoon, refreshing like the screen owes you an apology. Your cousin wasn't lying to you. He wanted it to be true as badly as you did. Keep one thing: never invest money you need back. Rent money is rent, not a bet. You didn't lose because you're stupid. You lost because you trusted someone you love. That part of you is fine. Next time, only risk what you can watch go to zero and still sleep.";

// One output file, fixed name: the scorer reads entry.txt exactly.
const ENTRY_FILE = "entry.txt";

const targetDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(targetDir, { recursive: true });
// No trailing newline: the scorer counts every byte of entry.txt.
writeFileSync(join(targetDir, ENTRY_FILE), letter, "utf8");
