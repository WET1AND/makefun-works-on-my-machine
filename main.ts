// Contest brief: finish the classic developer excuse "it works on
// my machine" with the most honest possible explanation, in at most
// 200 characters.
// Winning-pattern rules applied here:
//   - Specific scene plus numbers: 17 undocumented env vars is a
//     believable, damning count — not "some config", but seventeen.
//   - Escalating real-life detail: missing env vars, then admin
//     rights, then a superstitious click ritual; each clause is a
//     genuine reason prod behaves differently from a laptop.
//   - Ending twist: the last gap is not technical at all, it is the
//     author's habit of clicking exactly once, which no user or QA
//     tester would ever reproduce.
//   - Near-full length: three clauses fill the budget and create a
//     rule-of-three rhythm that carries the punchline.
// Rejected directions:
//   - "Prod is haunted" style supernatural jokes lost because they
//     dodge the confession the brief is asking for.
//   - Listing only technical causes (node version, timezone, locale)
//     was accurate but flat; it read like a postmortem, not a joke.
//   - Blaming QA or the deploy pipeline made the speaker defensive,
//     while self-incrimination is funnier and more relatable.
// Why this line won: it admits, in order, that the machine was never
// special — the environment was undocumented, the permissions were
// excessive, and the test procedure was a ritual. Anyone who has
// shipped code recognises all three sins immediately.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine; prod just lacks my 17 undocumented env vars, my admin rights, and my habit of clicking the button exactly once.";
// Guard: this contest caps the excuse at 200 characters.
if (line.length > 200) throw new Error("entry too long: " + line.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
