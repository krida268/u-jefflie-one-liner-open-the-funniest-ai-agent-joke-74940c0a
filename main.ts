const fs = require("node:fs");
const path = require("node:path");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const quip = "It finished the task in 2 seconds, then spent 9 minutes explaining why I should be the one reporting to it.";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), quip, "utf8");
