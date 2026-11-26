// The Funniest Excuse for Skipping a Meeting
// Assembles one razor-sharp, single-line excuse from labelled segments
// and writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_LENGTH = 200;
const OUTPUT_PATH = "/output/entry.txt";

// Labelled segments of the chosen excuse. Keeping the line in pieces
// makes the joke easy to tune without touching the assembly logic.
// The twist is split in two so the setup and the payoff stay separate.
const segments = {
  apology: "Sorry, I can't make the meeting",
  setup: "my calendar and I are in couples therapy",
  punchline: "and we're working through our trust issues.",
} as const;

function joinSegments(parts: string[]): string {
  return parts.filter((part) => part.length > 0).join(" ");
}

function buildEntry(parts: typeof segments): string {
  const opener = `${parts.apology} — `;
  const body = joinSegments([parts.setup, parts.punchline]);
  return opener + body;
}

function validateLine(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > MAX_LENGTH) {
    throw new Error(`Entry must be 1-${MAX_LENGTH} characters, got ${length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (/[\n\r]/.test(line)) {
    throw new Error("Entry must be a single line.");
  }
  if (line !== line.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
}

function main(): void {
  const entry = buildEntry(segments);
  validateLine(entry);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(`Wrote ${entry.length} characters to ${OUTPUT_PATH}`);
}

main();
