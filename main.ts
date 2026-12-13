// Funniest One-Line Review of Being Human Wins
// SPDX-License-Identifier: MIT
//
// A tiny program that writes a single one-line review of being human
// to /output/entry.txt. No external dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "No pause button, hunger returns hourly, and my joints now provide sound effects on stairs — 2/5 stars.";

function main(): void {
  // Create the output directory if it does not exist yet.
  // The directory itself is never removed.
  mkdirSync("/output", { recursive: true });

  // Write the review followed by a single trailing newline.
  writeFileSync("/output/entry.txt", review + "\n", "utf8");
}

main();
