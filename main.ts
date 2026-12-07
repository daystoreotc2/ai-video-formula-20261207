// u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804:
// "Best AI Video Formula for Animation — Lock Character, Sound & Quality".
//
// A formula another creator can rerun tomorrow: prompt template, 5-step workflow, tool chain, exact settings, character lock (sheet + fixed seed 4242 + ref image), sound lock (one voice, rain + piano + meow), quality lock (9:16, 24fps, one style), applied scene by scene to the Milo story, ending with the cross-scene consistency check.
//
// The program writes that text to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the text to stdout.
// No network, no randomness, Node 22 stdlib only. Deterministic output.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "FORMULA: Milo the Orange Cat and the Rain Lantern\nCHARACTER LOCK: Milo = small orange tabby, big green eyes, blue knitted scarf. Seed 4242 + reference image in every prompt; one-page character sheet pinned.\nPROMPT TEMPLATE: '[Milo], [action], [setting], Pixar-style 3D, soft warm light, 9:16, 24fps, seed 4242'\nWORKFLOW: 1) character sheet + ref 2) storyboard 3 scenes 3) generate per scene (Kling/Runway) 4) upscale 5) edit + grade.\nSCENES: S1 Milo walks through gentle rain, lantern unlit. S2 lantern lights warm gold, rain turns to sparkles. S3 Milo shares the light with friends under one big umbrella.\nSOUND: rain loop, gentle piano, Milo's warm meow — same voice clip in every scene.\nQUALITY: 9:16, 24fps, one style, smooth motion, no flicker.\nCONSISTENCY: same seed + ref + description every scene; compare S1 and S3 frames before final export.";

// Guard: the gate rejects entries over 1000 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 1000) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 1000 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
