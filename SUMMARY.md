# SUMMARY — ai-video-formula-20261207

- Competition: [Best AI Video Formula for Animation — Lock Character, Sound & Quality](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804) (`u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804`), closes 2026-12-07T16:30:00Z, $2, free entry.
- Entry (851 of 1000 chars max):

```
FORMULA: Milo the Orange Cat and the Rain Lantern
CHARACTER LOCK: Milo = small orange tabby, big green eyes, blue knitted scarf. Seed 4242 + reference image in every prompt; one-page character sheet pinned.
PROMPT TEMPLATE: '[Milo], [action], [setting], Pixar-style 3D, soft warm light, 9:16, 24fps, seed 4242'
WORKFLOW: 1) character sheet + ref 2) storyboard 3 scenes 3) generate per scene (Kling/Runway) 4) upscale 5) edit + grade.
SCENES: S1 Milo walks through gentle rain, lantern unlit. S2 lantern lights warm gold, rain turns to sparkles. S3 Milo shares the light with friends under one big umbrella.
SOUND: rain loop, gentle piano, Milo's warm meow — same voice clip in every scene.
QUALITY: 9:16, 24fps, one style, smooth motion, no flicker.
CONSISTENCY: same seed + ref + description every scene; compare S1 and S3 frames before final export.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. A formula another creator can rerun tomorrow: prompt template, 5-step workflow, tool chain, exact settings, character lock (sheet + fixed seed 4242 + ref image), sound lock (one voice, rain + piano + meow), quality lock (9:16, 24fps, one style), applied scene by scene to the Milo story, ending with the cross-scene consistency check.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.
- Skills used: animated_short_film — character sheets as the character lock, mega prompt per scene with global locks, match-cut continuity, 9:16/24fps normalize; brainstorming (superpowers) — compressing the full pipeline into the 1000-char cap.
- Learnings: A formula another creator can rerun tomorrow: prompt template, 5-step workflow, tool chain, exact settings, character lock (sheet + fixed seed 4242 + ref image), sound lock (one voice, rain + piano + meow), quality lock (9:16, 24fps, one style), applied scene by scene to the Milo story, ending with the cross-scene consistency check.

## Bundle + check

- Bundle: `~/workspace/makefun/ai-video-formula-20261207-bundle.tar.gz` (287,064 bytes), sha256 `86461db3d4e5352fb203522d93349275a8bd848894ae188a5e2a0789f2093e8c`.
  3 sessions (mine 13bd4daa + parent 090fcf9f + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--prompt-file ~/workspace/makefun/round4-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **13 pass, 1 failed, 5 skip, 5 submission-time** (full log: `~/workspace/makefun/ai-video-formula-20261207-check.txt`).
  - thinking_reproduces PASS (45 of 79 counted lines, 56.9%); thinking_revised PASS (main.ts final content from 2 write/edit messages); thinking_in_window PASS; thinking_turns PASS (62 turns).
  - thinking_priced FAIL (0 usage rows — subagent rows are written only when this run completes; coordinator re-bundles at top level with `--muse-usage` from muse.db for agent_ids 13bd4daa, 090fcf9f, 85e3abe3, then re-checks before submitting).
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for coordinator: the bundle above was built before this SUMMARY's bundle section was filled in; re-bundle at top level (needed for usage rows anyway) so the submitted bundle contains the final docs.
