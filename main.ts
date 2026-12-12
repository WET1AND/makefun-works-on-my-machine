// Iteration v2, fresh angle: instead of listing why prod differs,
// the speaker literally ships the machine. Numbers (14 kg, 6 days),
// a quoted IT verdict, and a closing warning as the twist.
// Parent review: taking the excuse literally is the fresh angle;
// 6 days of uptime makes the absurd deployment annoyingly right.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 200;

const line =
  "It works on my machine, so I shipped my machine: IT calls the 14 kg laptop zip-tied in the server rack 'not a deployment strategy,' yet prod has been up 6 days. Do not unplug or update it.";
if (line.length > 200) throw new Error("entry too long: " + line.length);

// The warning at the end doubles as an operations runbook:
// nobody may unplug or update the machine that is production now.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
