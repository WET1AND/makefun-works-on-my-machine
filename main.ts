// The one-line excuse after 'it works on my machine'.
// Each clause is a real prod gap: undocumented env vars, admin
// rights, and a click pattern nobody else would ever reproduce.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine; prod just lacks my 17 undocumented env vars, my admin rights, and my habit of clicking the button exactly once.";
if (line.length > 200) throw new Error("entry too long: " + line.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
