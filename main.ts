// The Funniest Three-Word Production Outage Alert
// Exactly three words before the parenthesis, one line, at most 140
// characters, written to /output/entry.txt for the pairwise judge.
import { mkdirSync, writeFileSync } from "node:fs";

// The deepest cut in incident response: the users become your monitoring
// stack while every dashboard stays a serene, confident green.
const alert =
  "Users Paged Us (our dashboard still insisted everything was green)";

const beforeParen = alert.split("(")[0].trim().split(/\s+/).length;
if (alert.length < 1 || alert.length > 140 || beforeParen !== 3) {
  throw new Error(
    `alert is ${alert.length} chars with ${beforeParen} words before the parenthesis; needs 1-140 chars and exactly 3`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alert + "\n", "utf8");
console.log(alert);
console.log(`(${alert.length}/140 chars, ${beforeParen} words before parenthesis)`);
