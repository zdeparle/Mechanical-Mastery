# Lesson manuscripts, films and lab handoffs

## Release status

Each lesson has a written explanation at `/watch/XX-XX?mode=read`. Every chapter includes the action in words and a way to open the relevant model. The text edition is usable without media. The film inventory in `public/films/manifest.json` is the publication boundary. An empty array means zero released films.

All 48 workshop lessons have narrated recordings, caption tracks and written editions. The [camera-rail film](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/watch/06-03) runs for 132 seconds. Four questions stop the action, and 42 cues connect the spoken explanation to captions and the searchable transcript. Keep earlier cuts separate so a change in timing cannot silently move a learner to a different scene.

## Editorial and engineering review

The 48 scripts contain 298 sections, 17,062 spoken words in 1,627 lines, 736 planned shots, 105 ungraded questions and 275 numerical checks. Thirty-nine sections end with a comparison. Each of those experiments offers both original setups and a column for the learner’s own readings. The rendered edition contains 1,630 cues. A caption can include a meaningful sound without spoken words.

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

Review each recording against its actual timeline. Check the printer corner under the same light before and after retuning, compare every handoff at its actual frame and recheck caption legibility in a narrow browser. Listen for misplaced emphasis and units that are easy to mishear. Inspect the first and last frame of each transition. Count a film only after publication and a browser check.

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

Use Python 3.11 or newer for file digest checks and a compatible interpreter for the pinned packages. The renderer can use an existing local voice environment. To prepare a separate one, run the following commands.

```sh
python3 -m venv .renders/python
.renders/python/bin/python3 -m pip install -r media/requirements.txt
```

Point `MM_VOICE_MODEL` at the extracted [sherpa-onnx Kokoro multilingual int8 v1.0 bundle](https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/kokoro.html). It must contain the English lexicon, tokens, voices, ONNX weights and eSpeak data directory. The audio tool checks the expected file hashes and the runtime version before synthesis. Set `MM_VOICE_PYTHON` to use a different interpreter and `MM_FFMPEG` to select an FFmpeg executable with libx264 and AAC.

The renderer builds the rail studio in memory and serves it inside an isolated browser tab. For an existing local Vite studio, point `MM_STUDIO_URL` at its loopback address, such as `http://127.0.0.1:5274`. Use a local Chrome installation, Playwright Chromium, or set `MM_CHROMIUM` to the executable. The capture bridge blocks external requests. Keep model files, browser caches, audio and videos outside the public tree.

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

The verifier checks movie and caption timing, numerical handoffs, checksums, decode integrity, keyframe intervals and audio statistics. With no lesson IDs the course audit requires all 48 records.

Private build storage is bounded. Each job checks for at least 9 GiB free and warns at 1.5 GiB of cache. The queue stops starting jobs at 4.7 GB. Only its temporary job directory is removed automatically. Verify remote checksums and archive masters before reclaiming any completed work.

## Hosting and browser checks

The public files live in the [project’s film release](https://github.com/zdeparle/Mechanical-Mastery/releases/tag/workshop-v2). Each file name contains the first 16 hexadecimal digits of its SHA-256 digest. Add new files to the release and retain earlier editions. Only the poster, chapters, captions and asset record ship with the reader. Development uses `.renders/web`. A deployment uses the GitHub release or the configured `VITE_FILM_BASE_URL`. Include the trailing slash.

The host redirects byte requests to a generic binary download. Supply an explicit MP4 source type. Without it WebKit rejected the redirect before loading a frame. Serve the transcript and caption text from the same origin as the player. Send no account credentials to the movie host. Check the transfer and run the player tests against a clean preview server with a browser that decodes H.264.

```sh
npm run films:verify -- 06-03 --remote 'https://github.com/zdeparle/Mechanical-Mastery/releases/download/workshop-v2/'
MM_LIVE_FILMS=1 MM_TEST_URL=http://127.0.0.1:5275 node_modules/.bin/playwright test tests/browser/companion*.spec.ts tests/browser/reading-history.spec.ts
```

The browser tests cover reading without a movie, a 24 mm bracket constraint, chapter bookmarks, response persistence, seeking, continuous viewing, clip boundaries and retry. A warm cache can supply a missing reading. Test the transcript fallback separately with the offline worker disabled. On macOS, WebKit may fetch media outside the browser test’s request handler. Give the first player an incomplete file, then load the actual film on retry.

Run `MM_LIVE_FILMS=1 npm run e2e -- tests/browser/library.spec.ts` for every available film in the three installed engines. Set `MM_SCREEN=06-03,11-01` to select specific published lessons for a local check. The main-branch workflow always checks the full inventory in Chrome. Each screening starts in an empty guest profile. It checks native caption timing, changes chapters from the transcript, opens each decision, compares the actual lab readings and returns to the film.

Together the 48 active 720p files contain 156,208 frames at 24 fps, or 1 hour 48 minutes 29 seconds to the nearest second. The 401,195,465 bytes include narration and machine sounds. A complete viewing uses about 401 MB, before replays and download overhead. The example in the [capacity report](performance.md) uses the measured average of 493.12 kb/s. The rail film alone is 12,037,476 bytes. Count active editions from the manifest, since the [GitHub release](https://github.com/zdeparle/Mechanical-Mastery/releases/tag/workshop-v2) also retains earlier cuts.

On 31 December each current file passed a full download digest check and a partial request through the redirect. In Chromium, WebKit and Firefox, the 48 player journeys per engine exercised 105 decision stops per engine. The test compares the caption track with the transcript and checks that the destination experiment opens. These automated checks establish delivery and interaction. Technical interpretation and listening review are separate.

## Attribution and limits

The project scripts, worked examples and descriptions are original. Their scientific references travel with each lesson. The voice uses [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) under Apache 2.0, with the [af_heart voice](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) and local sherpa-onnx synthesis. Model weights and speech runtime binaries are separate workstation dependencies. The source contains original procedural machine sounds and no music. Caption planning follows [W3C guidance on captions](https://www.w3.org/WAI/media/av/captions/). Questions interrupt a demonstration to invite a prediction or calculation. They never establish proficiency or create a graded attempt.

## Keeping a saved excerpt through an edit

A learner may save the few seconds just before a question. Changing the length of an earlier scene can move a different question into that interval. A saved excerpt keeps its recording version and both time marks. On opening it, the player checks the range against that recording and offers the earlier question, transcript, captions and decision record. A separate link opens the current lesson.

Before publishing an edit, retain the outgoing MP4 at its existing release address. Save the outgoing cue sheet in `src/course/recordings` and its caption file in `public/recordings`, using the complete versioned asset stem for both. Add the cue sheet to the [explicit list](../src/views/filmHistory.ts). The first such list covers all 48 original workshop recordings. Excerpts load on request. A missing or invalid recording cannot silently open a different cut.

Run the [metadata tests](../tests/companion/filmHistory.test.ts) and [saved-clip journeys](../tests/browser/saved-clips.spec.ts). They simulate a later edit, check the old prompt after returning from the lab and check caption selection and recovery from a failed video request. Also play a real earlier link when changing the published cut.
