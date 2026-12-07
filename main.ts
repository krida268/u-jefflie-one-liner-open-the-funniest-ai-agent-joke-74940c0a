import { mkdirSync as jokeMkdir, writeFileSync as jokeWrite } from "node:fs";
const jokeOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const jokeEntryText = "My agent gave me 30 seconds to approve its deploy, timed me out, and retried with my manager.";
jokeMkdir(jokeOutDir, { recursive: true });
jokeWrite(`${jokeOutDir}/entry.txt`, jokeEntryText);
