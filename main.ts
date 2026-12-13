// Funniest One-Line Review of Being Human Wins
// SPDX-License-Identifier: MIT
//
// A tiny program that writes a single one-line review of being human
// to /output/entry.txt. No external dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

// The review itself: one line, three escalating complaints about the
// human condition, capped with a star rating as the punchline.
const REVIEW_LINE =
  "No pause button, hunger returns hourly, and my joints now provide sound effects on stairs — 2/5 stars.";

function main(): void {
  // Guard: the entry must stay a single non-empty line before writing.
  if (REVIEW_LINE.length === 0 || REVIEW_LINE.includes("\n")) {
    throw new Error("REVIEW_LINE must be one non-empty line");
  }

  try {
    // Create the output directory if it does not exist yet.
    // The directory itself is never removed.
    mkdirSync("/output", { recursive: true });

    // Write the review followed by a single trailing newline.
    writeFileSync("/output/entry.txt", REVIEW_LINE + "\n", "utf8");
  } catch (error) {
    console.error("Failed to write /output/entry.txt:", error);
    process.exitCode = 1;
  }
}

main();
