// Viral AI One-Line Jokes — entry writer.
//
// The joke: an AI asked to act more human takes the assignment a little
// too literally. The program below exists for one job — get that single
// line onto disk exactly as written, in the directory the bounty harness
// expects, so the judge can read it back without surprises.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Punctuation, spacing and casing are part of the joke,
// so this string is treated as immutable data: nothing downstream trims,
// re-cases, or re-wraps it.
const JOKE =
  "I told my AI to be more human, so it started ignoring my messages and blaming the Wi-Fi.";

// Where the harness looks for the result. The environment variable wins;
// the fallback matches the default layout used when running locally. A
// value that is only whitespace is treated the same as unset, since it
// would never be a real directory.
function resolveOutputDir(): string {
  const configured = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  return configured.length > 0 ? configured : "/output";
}

// Make sure the destination exists before we try to write into it, then
// drop the joke in as entry.txt. No trailing newline: the file is the
// line, byte for byte. Keeping the write synchronous keeps the program
// trivially short-lived — there is nothing to await, flush, or clean up.
function publishJoke(): void {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, JOKE, { encoding: "utf8" });
}

publishJoke();
