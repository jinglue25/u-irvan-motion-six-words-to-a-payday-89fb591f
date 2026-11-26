import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "First payday: bought RAM, felt rich.";
const outputDir = new URL(
  `${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/`,
  import.meta.url,
);
const outputFile = new URL("entry.txt", outputDir);

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, `${line}\n`, "utf8");

const length = readFileSync(outputFile, "utf8").trim().length;
if (length === 0 || length > 60) {
  throw new Error(
    `Entry must contain 1–60 characters after trimming; received ${length}.`,
  );
}
