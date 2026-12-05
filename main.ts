// Rapid BTC Call Sprint — make.fun entry.
// Priced off the live market on 2026-12-05 ~09:15 CST: BTC ~$44,500–
// $45,200, down ~15% in a day and ~23% in a week after the flush to
// $42,000. Call: an oversold bounce to $47,000 next, as the panic
// flush washed out sellers and dip buyers step in.
// Revision (review pass): re-checked the 160-char gate locally — 149 chars,
// entry text unchanged.
// Writes one original BTC call to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Bitcoin bounces to $47,000 next: the $42,000 flush washed out the panic sellers, dip buyers are stepping in, and the oversold bounce has room to run.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 160-char gate.
