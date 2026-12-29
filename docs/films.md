# Lesson manuscripts, films and lab handoffs

## Release status

Each lesson has a written explanation at `/watch/XX-XX?mode=read`. Every chapter includes the action in words and a way to open the relevant model. The text edition is usable without media. The film inventory in `public/films/manifest.json` is the publication boundary. An empty array means zero released films.

The content-first build has 48 manuscripts. Film production is paused. One earlier local 06-03 proof lasts 130 seconds. Its length, voice edit and final reference bar differ from the current script. Its 10 chapters, 40 cues and four decisions belong to that specific recording. The dev server can serve it from the ignored `.renders/proofs` folder. A production deployment cannot request it. No prototype, silent preview or text route counts toward the narrated-film target.

## Editorial and engineering review

The written edition currently contains 298 sections, 1,627 lines of narration, 719 planned shots, 105 ungraded questions and 275 numerical checks across 48 lessons. Thirty-nine sections end with a comparison. Each of those experiments offers both original setups and a column for the learner’s own readings. These counts refer to source material. A shot plan does not establish playback or timing.

I reviewed each manuscript against its study objective, rig conventions and a delayed transfer prompt. The table records representative corrections from that pass. The numerical checks compare stated results with the live model. The separate guide tests include independent calculations. Neither process constitutes outside expert review.

| Chapter | Questions | Checked cases | Corrections to the lesson or experiment |
| --- | ---: | ---: | --- |
| 01 | 9 | 23 | Added a delivery sensor independent of roller counts and explained why a zero average velocity still allows guide wear. |
| 02 | 9 | 26 | Split the ramp at its actual zero crossing. Distinguished the continuous speed bound from the smallest feasible dial setting. |
| 03 | 9 | 25 | Specified the bolted instrument mass. The pulse design starts with the failing triangle so the learner chooses a repair. |
| 04 | 9 | 21 | Checked the overhang about both supports. An additional support needs deformation and contact information. |
| 05 | 8 | 24 | Supplied both tie moduli and the initial shaft diameter. Kept the effect of guide rotation separate from equal plate travel. |
| 06 | 10 | 17 | Weighted the locations of the part centers in the T section. Protected the camera reveal in the chapter list. The bracket check uses the full 24 mm height. |
| 07 | 9 | 25 | Distinguished damping ratio from amplitude decay. The starting delay does not disclose the calculated one. Both the corner and the periodic trial get separate limits. |
| 08 | 9 | 21 | Made the nut-factor denominator explicit. Checked clamping loss and fatigue at different ends of the tightening interval. |
| 09 | 8 | 24 | Held cylinder volume fixed during the pressure reference change. Closed the engine cycle using both external heats. |
| 10 | 8 | 22 | Distinguished mean flow from a moving dye particle. The bypass comparison includes the flow that misses both coolers. |
| 11 | 8 | 26 | Quantified the effect of better seating. Added a powered cooldown whose final equilibrium differs from the last recorded sample. |
| 12 | 9 | 21 | Specified separate part tolerances, known gauge bias and residual error. Distinguished simulated checks from held-out trials on real parts. |

The media review still needs actual listening and frame inspection after production resumes. In particular, verify the printer corner under the same light before and after retuning, compare every film handoff at its actual frame, and recheck caption legibility in a narrow browser.

## Following a written experiment

Open `/watch/04-02?chapter=4&mode=read#scene-4`. The lamp can travel 5 m, but the example pauses at 80% of its run. At 4 m the load is directly above the roller. The pin has zero vertical reaction. Choose **Read at end** and compare. At 5 m the pin would have to pull down with 150 N. A loose foot could lift. Matching the replay positions compares both setups at 100% without moving the original pause.

Each comparison uses the unit reported by that run. In 01-01, 1,800 mm and 1.8 m describe the same distance. The panel marked 1,800 m has a calibration error. A missing quantity carries an explanation. Zero flow in 10-03 leaves the Darcy factor undefined.

The written questions in `src/views/companionQuestions.ts` name the settings to vary and supply the givens. The lab repeats them. The 25 shortcuts set only conditions stated in the question. For example, a pulley comparison offers each proposed radius. The learner still chooses among the resulting speeds. In `companionEvidence.ts`, check the actual settings, signs and replay position before interpreting an outcome. In 08-04 the written brief requires at least 0.30 kN of clamp and a fatigue index below 0.50. The separate challenge has different limits.

A draft stays editable. Keeping a response or comparing a run saves the first nonempty answer alongside later revisions. In the next section the reader can reopen that response and the captured readings, then return to the question. The example continues with its published settings. A saved run stores the exact pause separately from the section number. The active `#scene-n` takes precedence over an earlier `chapter` query on reload. Old links without the fragment still work.

## Editing a written lesson

Each TypeScript source under `media/episodes` contains the line-by-line script, accessible descriptions, keyed shots, numerical examples, decisions and lab settings. Written numbers and units use the displayed notation. A separate pronunciation string supplies the words the narrator should say.

Run these commands from the project root with the project’s Node 24 dependencies installed.

```sh
node --import tsx media/manuscripts.ts --write 07-04
node --import tsx media/manuscripts.ts --check --all
node --import tsx --test tests/companion/*.test.ts
node_modules/.bin/tsc -p media/tsconfig.json --noEmit
```

The first command writes one public `.read.json`. Omit the lesson ID to regenerate all available scripts. The second compares every published text file with the source, including references supplied by the engineering models. It checks the 48 IDs, numerical witnesses, allowed parameter ranges, plot selections, checkpoint order, pronunciation notation, repeated text and caption wrapping. A passing check cannot judge pacing, a confusing explanation or the audibility of a unit.

Manuscript versions depend on the chapter text and lab states. Video versions depend on the encoded asset. Play position and written responses use different keys for different editions. A timestamp is in film seconds. A handoff fraction is the separate simulation position from zero to one. Exploring a chapter uses an isolated copy of the lab, leaving free-play settings intact.

When revising prose, compare the old and new section order, prompts, controls, paired setups and stops. Record compatible editions explicitly in `src/course/readingHistory.ts`. Keep each supported earlier version in order, including versions the reader could have skipped. A changed question starts with a blank response and its own controls. Its previous wording and response remain under **Earlier question and response**. Never map a film timestamp onto a revised written exercise.

Reading, watching and running an experiment record exposure. Each response keeps the learner’s first saved wording alongside later revisions. A response, a bookmark or a saved clip cannot create a graded attempt. The progress export tests exercise each of those record types. A separate test checks that these activities alone cannot confer independent or retained status.

## Preparing a production workstation

Use these steps only when media work resumes. Python 3.11 or newer is required for file digest checks. Use a Python interpreter compatible with the pinned packages. The renderer can use an existing local voice environment. To prepare a separate one, run the following commands.

```sh
python3 -m venv .renders/python
.renders/python/bin/python3 -m pip install -r media/requirements.txt
```

Point `MM_VOICE_MODEL` at the extracted [sherpa-onnx Kokoro multilingual int8 v1.0 bundle](https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/kokoro.html). It must contain the English lexicon, tokens, voices, ONNX weights and eSpeak data directory. The audio tool checks the expected file hashes and the runtime version before synthesis. Set `MM_VOICE_PYTHON` to use a different interpreter and `MM_FFMPEG` to select an FFmpeg executable with libx264 and AAC.

The opening rail uses the local studio. Start the project’s Vite development server and point `MM_STUDIO_URL` at its loopback address, such as `http://127.0.0.1:5274`. Use a local Chrome installation, Playwright Chromium, or set `MM_CHROMIUM` to the executable. The capture bridge blocks external requests. Keep model files, browser caches, audio and videos outside the public tree.

## Editing and checking a film

```sh
npm run film -- 06-03 --voice
npm run film -- 06-03 --board
npm run film -- 06-03 --proof
npm run film -- 06-03
npm run films:changed
npm run films:verify -- 06-03 --masters
npm run films:audit
```

The first three commands produce local review material. Listen to the entire narration before approving the edit. Review scientific terminology, equations, units, timing, pauses, meaningful sound effects and every checkpoint. Inspect the moving shots and the smallest meaningful labels at phone size. Check the numerical example with a second method. The automatic checks do not confer expert review.

The voice edit is checked against the manuscript before encoding. Checks include every spoken line and effect, cue boundaries, section titles, accessible descriptions, pause windows, lab parameters and experiment time. The script rejects a question that would interrupt a word or skip a caption on resume. The timing tests use an artificial clock in memory and do not create a film. A fresh local proof writes its own JSON, WebVTT and poster beside its MP4 and preserves the previous proof in its local archive.

The full render streams 24 frames per second to FFmpeg. It produces a 1080p master and a progressive 720p web file with an early metadata index, 48 kHz mono audio and a maximum two-second keyframe gap. Both files use the versioned asset name in their respective local directories. The renderer validates the metadata, poster and WebVTT in the job directory before moving them to the public folder and updating the inventory. A local entry still requires verified hosting before deployment. The changed-assets command fingerprints inputs and keeps verified unchanged records. Use the single-film command to regenerate a missing local file.

The verifier checks movie and caption timing, numerical handoffs, checksums, decode integrity, keyframe intervals and audio statistics. With no lesson IDs, the course audit deliberately requires all 48 records. The content-first build cannot pass that release gate.

Private build storage is bounded. Each job checks for at least 9 GiB free and warns at 1.5 GiB of cache. The queue stops starting jobs at 4.7 GB. Only its temporary job directory is removed automatically. Verify remote checksums and archive masters before reclaiming any completed work.

## Hosting and browser checks

A deployment uses the configured immutable release prefix or `VITE_FILM_BASE_URL`. Keep the final slash. A local development server looks in `.renders/web`. Playback obtains the timestamped transcript from local metadata and uses no credentialed media transport. Verify range responses and full file integrity before announcing a release.

```sh
npm run films:verify -- 06-03 --remote "$VITE_FILM_BASE_URL"
MM_TEST_URL=http://127.0.0.1:5274 node_modules/.bin/playwright test tests/browser/companion*.spec.ts tests/browser/reading-history.spec.ts
```

The browser tests cover reading without a movie, a 24 mm bracket constraint, chapter bookmarks and controls, response persistence, keyboard seeking, continuous viewing, clip boundaries, retry and text fallback. The private proof tests require the local proof. A hosted release additionally needs live browser checks against its final URL. A file hash cannot establish browser playback.

The first local rail proof is 11,816,587 bytes over 130 seconds, about 727 kb/s including audio. At that example rate, one complete viewing per learner is about 1.18 GB per 100 learners or 11.82 GB per 1,000. A scenario of 48 equally sized viewings per learner would transfer about 56.7 GB or 567 GB respectively, before retries and overhead. These are planning estimates based on one proof. Replace them with inventory measurements when available.

## Attribution and limits

The project scripts, worked examples and descriptions are original. Their scientific references travel with each lesson. The voice uses [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) under Apache 2.0, with the [af_heart voice](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) and local sherpa-onnx synthesis. Model weights and speech runtime binaries are separate workstation dependencies. The source contains original procedural machine sounds and no music. Caption planning follows [W3C guidance on captions](https://www.w3.org/WAI/media/av/captions/). Questions interrupt a demonstration to invite a prediction or calculation. They never establish proficiency or create a graded attempt.
