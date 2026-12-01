import { mkdirSync, writeFileSync } from "node:fs";

// The funniest dating-app bio a robot vacuum cleaner would post about itself:
// a crumb-eating, sock-swallowing machine that always comes home to its dock.
// Written as one single line with no trailing newline, so the gate sees
// exactly the bio and nothing else. Same bytes on every run.
const bio =
  "Part-time crumb eater, full-time dust-bunny chaser. I once swallowed your sock whole — but don't worry, I always come home to my dock.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
