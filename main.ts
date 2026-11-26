// Entry for make.fun: "Invent a Word We Need"
// (u-deranalabs-invent-a-word-we-need-17a020e0)
//
// Candidates considered in this session:
//   - flakeglee: the quiet joy when someone else cancels plans you secretly
//     didn't want to keep. (Good, but the joy is a little too niche.)
//   - scrollblank: the hollow feeling after an hour of scrolling you can't
//     remember. (Relatable, but "blank" does most of the work.)
//   - phonoshield: using your phone as a shield to avoid talking to someone
//     nearby. (Clear, but reads more like a device than a feeling.)
//   - wifail: the sinking feeling when the Wi-Fi dies mid-sentence on an
//     important call. (Fun, but tied to one technology.)
//   - sendchill (chosen): names a feeling everyone recognises at once and
//     English has no word for — the cold flutter just before you hit send
//     on a message you can never take back. Sayable, spellable, memorable,
//     and it sounds like English could have grown it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "sendchill (n.) the cold flutter in your stomach in the split second before you hit send on a message you can't take back.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
if (ENTRY.length === 0 || ENTRY.length > 140) {
  throw new Error(
    `entry must be 1-140 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars): ${ENTRY}`);
