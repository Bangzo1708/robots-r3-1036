import { chmodSync, writeFileSync } from "node:fs";

// One-line joke entry: a fridge robot quietly takes over the kitchen,
// escalating from a single carton of milk to policing midnight snacks.
const joke =
  "I used to buy 1 carton of milk; now the fridge robot orders 9 yogurts, hides 5 snacks, and rates my midnight raids—I'm just the tenant it feeds.";

const outputPath = "/output/entry.txt";

writeFileSync(outputPath, `${joke}\n`, "utf8");

try {
  chmodSync(outputPath, 0o644);
} catch {
  // The entry file is already written; permissions are best-effort only.
}
