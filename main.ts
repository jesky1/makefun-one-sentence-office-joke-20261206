import {
  mkdirSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

const line =
  "Our meeting about reducing meetings ran long, so we scheduled a follow-up to discuss why nobody respects the calendar.";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), {
  recursive: true,
});
writeFileSync(out, line + "\n", "utf8");
