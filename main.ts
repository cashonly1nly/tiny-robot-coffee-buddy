// Tiny Robot Coffee Buddy — entry program for the make.fun art jam.
// Copies the shipped artwork robot.png to /output/entry.png, byte for byte,
// deterministically on every run. No network, no randomness, no secrets.
import { copyFileSync, mkdirSync, chmodSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "robot.png");
const outDir = "/output";
const out = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, out);
chmodSync(out, 0o644);

// Read-back verification: the written output must be byte-identical to the
// shipped artwork. Fail loudly instead of silently shipping a corrupt copy.
const expected = readFileSync(src);
const written = readFileSync(out);
if (!expected.equals(written)) {
  throw new Error(
    `entry.png verification failed: output (${written.length} bytes) ` +
      `does not match robot.png (${expected.length} bytes)`,
  );
}
