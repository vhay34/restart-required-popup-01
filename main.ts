import { mkdirSync, writeFileSync } from "node:fs";

// Locked entry (162 chars, 164 UTF-8 bytes): deadpan corporate-OS voice
// overrides "Do Not Disturb" mid-pitch and takes the next slide itself.
const entry =
  "Restart required to install updates: we saw \"Do Not Disturb\" is on while 12 executives watch your Q4 pitch—restarting in 10 seconds so we can take the next slide.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
