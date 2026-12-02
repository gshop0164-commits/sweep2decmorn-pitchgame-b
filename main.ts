// Pitch a Game in One Line — variant B: "Inbox Zero: Doom".
// The pitch is built from short fragments so the title, the setup and the
// stakes stay readable, then joined into a single line under 140 chars
// and written to /output/entry.txt.
import * as fs from "node:fs";

const fragments: string[] = [
  "Inbox Zero: Doom",
  "— you are the last intern in a haunted office,",
  "and every unread email is a monster you must slay before 9 a.m.",
];

const pitchLine = fragments.join(" ");

if (pitchLine.length < 1 || pitchLine.length > 140) {
  throw new Error(`bad pitch length: ${pitchLine.length}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", pitchLine, { encoding: "utf8" });
console.log("wrote pitch:", pitchLine.length, "chars");
