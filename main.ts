// The Lantern Keeper's Last Night — hand-in program (Node 22, standard library only).
//
// It copies this repository's game/ and screenshots/ beside it into the output
// directory and writes output/dossier.json with buildDossier from the vendored
// make.fun library. The grader runs it twice and both runs must write the same
// bytes, so there is no timestamp, no randomness and no network here — just a
// copy and a deterministic dossier build.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

// The repository root is the directory holding this file; the output directory
// is /output in the grader, or MAKEFUN_OUTPUT_DIR when run locally.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the competition gate: the dossier text is capped at 160 KiB, at
// most 4 screenshots of at most 256 KiB each, game/ at most 993 entries and
// 48 MiB with no path over 1000 bytes. buildDossier enforces them and refuses
// with a DossierError naming the first breach; we surface that plainly.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntryTree(sourceDir: string, targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  cpSync(sourceDir, targetDir, { recursive: true });
}

function checkHandIn(): string[] {
  const problems: string[] = [];
  const gameDir = join(repoRoot, "game");
  const shotsDir = join(repoRoot, "screenshots");
  if (!existsSync(join(gameDir, "index.html"))) {
    problems.push("game/index.html is missing");
  }
  if (!existsSync(shotsDir)) {
    problems.push("screenshots/ is missing");
  } else {
    const shots = readdirSync(shotsDir)
      .filter((name) => !name.startsWith("."))
      .sort();
    if (shots.length < 3 || shots.length > 4) {
      problems.push(`screenshots/ holds ${shots.length} images, need 3 or 4`);
    }
    for (const name of shots) {
      const size = statSync(join(shotsDir, name)).size;
      if (size > 262144) problems.push(`screenshots/${name} is ${size} bytes (max 262144)`);
    }
  }
  return problems;
}

const problems = checkHandIn();
if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exitCode = 1;
} else {
  mkdirSync(outputDir, { recursive: true });
  copyEntryTree(join(repoRoot, "game"), join(outputDir, "game"));
  copyEntryTree(join(repoRoot, "screenshots"), join(outputDir, "screenshots"));
  try {
    writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, dossierCaps));
    // The grader runs this program twice and demands identical bytes, so
    // confirm the dossier landed and say how big it is — a missing or empty
    // file here is a failed hand-in, not a quiet one.
    const dossierBytes = statSync(join(outputDir, "dossier.json")).size;
    if (dossierBytes === 0) throw new Error("dossier.json was written empty");
    console.log(`main.ts: wrote ${outputDir}/dossier.json (${dossierBytes} bytes)`);
  } catch (err) {
    console.error(`main.ts: no dossier.json written: ${err instanceof Error ? err.message : err}`);
    process.exitCode = 1;
  }
}
