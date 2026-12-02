import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Kalau semua air sama, seduh saja kopimu pakai air laut. H₂O-nya sama, garamnya bikin perkara.";

// The grader mounts /output, but creating it when absent keeps a local
// run working too; the write itself stays a single direct write.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
