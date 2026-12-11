import { mkdirSync, writeFileSync } from "node:fs";

// Locked entry (94 chars): patch paradox — the patch fixes a data-loss bug
// by causing data loss itself.
const entry =
  "Restarting to patch a rare bug that discards open work—by discarding your finished tax return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
