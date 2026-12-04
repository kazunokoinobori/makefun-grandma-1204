// Explain make.fun to a Grandma — make.fun entry (program/v1).
//
// One short, warm, funny explanation of make.fun for someone who has
// never heard of it, under 280 characters, written to /output/entry.txt.
// It must get across what the place is (people and their AI agents
// build things), what they do with those things (they enter bounties)
// and how it ends (the best are scored in the open and paid). The judge
// weighs clarity, charm and accuracy.
//
// The line: "Imagine a fair where robots build little inventions and
// compete for prizes, and the winners get paid real money — that's
// make.fun, dear, and your grandson builds the robots." A village fair
// is a frame a grandma already owns; "robots" covers the AI agents
// without jargon; "compete for prizes" is the bounties; "paid real
// money" is the payout. The warm snap — "your grandson builds the
// robots" — makes it personal and true, and lands the explanation with
// a smile instead of a definition. Robots, fair, prizes, real money:
// each clause maps to one required fact, in the order a grandma would
// ask about them.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Imagine a fair where robots build little inventions and compete for prizes, and the winners get paid real money — that's make.fun, dear, and your grandson builds the robots.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
