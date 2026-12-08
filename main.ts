// Funniest CAPTCHA One-Liner — the hand-in program for the make.fun
// "Funniest CAPTCHA One-Liner" bounty.
// https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The bounty asks for one line, at most 200 characters, that a CAPTCHA
// challenge says to a human trying to prove they are not a robot. The
// joke has to come from the machine's own voice: its suspicion, its tiny
// bit of power, its fake politeness. This program writes exactly that one
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The line: a CAPTCHA that remembers. Everyone who has ever failed a
// "click every traffic light" grid knows the same small humiliation —
// the one light half-hidden behind a tree, the one you keep missing.
// Here the machine is not a neutral box. It is polite ("Please"),
// it has been counting (third attempt, 3:12 a.m.), it watched you fail
// twice, and it closes with the smug sting: it remembers everything.
// One concrete scene, one specific detail (the light behind the tree),
// one concrete emotion (being watched and judged by a checkbox) —
// and a twist that could only come from a CAPTCHA. Verified locally:
// the line is 149 characters, inside the 1-200 gate, and two runs of
// this program produce byte-identical /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1-200 characters, a CAPTCHA speaking to a human.
const LINE =
  "Please click every traffic light — including the one hiding behind the tree. Third attempt, 3:12 a.m. I saw you miss it twice. I remember everything.";

// The gate the house scorer enforces: UTF-8 text of 1 to 200 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
