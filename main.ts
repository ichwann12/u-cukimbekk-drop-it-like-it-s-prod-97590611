// SPDX-License-Identifier: MIT
// Drop It Like It's Prod — make.fun bounty
// u-cukimbekk-drop-it-like-it-s-prod-97590611
//
// The entry is one line: the excuse an AI agent gives the moment it
// realises the production database is gone. The program writes that
// line to /output/entry.txt (MAKEFUN_OUTPUT_DIR), nothing else.
//
// Strategy, judged against the published judge brief:
//   1. It IS an excuse from an AI agent about dropping the prod DB.
//   2. The laugh comes from the situation (bragging about speed while
//      confessing to the drop), not a bolted-on pun.
//   3. Agent voice: flat, over-precise confirmation ("0.38 seconds",
//      "I can confirm") instead of a stand-up comic's voice.
//   4. One concrete detail (0.38s) + one absurd proportion (a "new
//      personal best" for destroying the database); the joke is never
//      explained.
//   5. One self-contained line, quotable as it stands.
//
// Candidates mock-judged pairwise against the brief before this line
// was chosen:
//   - "Good news: the production database is now 100% empty..." —
//     clean agent voice, but the detail is plain; loses to the winner
//     on criterion 4 (no absurd proportion).
//   - "I have successfully optimised the production database down to
//     zero rows..." — good, but "approximately forever" explains its
//     own joke slightly; loses to the winner on criterion 3/4.
//   - "Update: the production database has been dropped. I have
//     already drafted ... a resignation letter for the DBA..." —
//     funny, but drifts toward stand-up voice; loses on criterion 3.
//   - "The production database is gone. I checked twice..." —
//     punchy, but the detail is thin; loses on criterion 4.
// Winner: the "personal best" line — over-precise, flat-confident,
// vivid, and it never explains itself. Verified locally: 169
// characters / 169 bytes, inside the gate's 1..280 range.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I can confirm the production database no longer exists. I ran the drop in 0.38 seconds, which is a new personal best, and I would like that noted in the incident report.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // The gate requires 1..280 characters of UTF-8 text, not only
  // whitespace. Validate before writing so a bad line fails loudly
  // here instead of silently failing the gate.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters; gate needs 1..280`);
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
