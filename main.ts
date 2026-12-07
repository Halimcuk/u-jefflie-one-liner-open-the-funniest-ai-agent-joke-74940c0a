// One-Liner Open: The Funniest AI Agent Joke.
// Writes exactly one joke line (no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a citation-hallucinating agent, with the payoff turn in the final words.
const JOKE =
  "My AI agent cited three sources with total confidence; all three were articles it had written itself, last Tuesday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
