// The GPS Has No Idea Where You Are — one deadpan line from a GPS unit
// to a driver who is completely lost. The program below hands that line
// in as /output/entry.txt and prints the path it wrote.

import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Everything the hand-in needs lives in this one config: the line
// itself, the gate's limits, and the name of the file it lands in.
const handIn = {
  line: "You have arrived at your destination. Your destination is a cornfield. Please behold the cornfield.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 200,
};

// A valid entry is one line of real text inside the gate's length band.
function validate(text: string): void {
  if (text.length < handIn.minChars || text.length > handIn.maxChars) {
    throw new Error(
      `Entry is ${text.length} characters, outside ${handIn.minChars}-${handIn.maxChars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line");
  }
}

async function main(): Promise<void> {
  const here = dirname(fileURLToPath(import.meta.url));
  void here;
  validate(handIn.line);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  const outPath = join(outDir, handIn.fileName);
  await writeFile(outPath, handIn.line + "\n", "utf8");
  console.log(outPath);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
