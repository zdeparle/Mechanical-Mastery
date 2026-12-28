# Lesson manuscripts, films and lab handoffs

## Release status

Each lesson has a written explanation at `/watch/XX-XX?mode=read`. Every chapter includes the action in words and a way to open the relevant model. The text edition is usable without media. The film inventory in `public/films/manifest.json` is the publication boundary. An empty array means zero released films.

The content-first build has 48 manuscripts. Film production is paused. One earlier local 06-03 proof lasts 130 seconds. Its length, voice edit and final reference bar differ from the current script. Its 10 chapters, 40 cues and four decisions belong to that specific recording. The dev server can serve it from the ignored `.renders/proofs` folder. A production deployment cannot request it. No prototype, silent preview or text route counts toward the narrated-film target.

## Editing a written lesson

Each TypeScript source under `media/episodes` contains the line-by-line script, accessible descriptions, keyed shots, numerical examples, decisions and lab settings. Written numbers and units use the displayed notation. A separate pronunciation string supplies the words the narrator should say.

Run these commands from the project root with the project’s Node 24 dependencies installed.

```sh
node --import tsx media/manuscripts.ts --write 07-04
node --import tsx media/manuscripts.ts --check --all
node --import tsx --test tests/companion/player.test.ts
node_modules/.bin/tsc -p media/tsconfig.json --noEmit
```

The first command writes one public `.read.json`. Omit the lesson ID to regenerate all available scripts. The second compares every published text file with the source, including references supplied by the engineering models. It checks the 48 IDs, numerical witnesses, allowed parameter ranges, plot selections, checkpoint order, pronunciation notation, repeated text and caption wrapping. A passing check cannot judge pacing, a confusing explanation or the audibility of a unit.

Manuscript versions depend on the chapter text and lab states. Video versions depend on the encoded asset. Play position and written responses use different keys for different editions. A timestamp is in film seconds. A handoff fraction is the separate simulation position from zero to one. Exploring a chapter uses an isolated copy of the lab, leaving free-play settings intact.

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

The full render streams 24 frames per second to FFmpeg. It produces a 1080p master and a progressive 720p web file with an early metadata index, 48 kHz mono audio and a maximum two-second keyframe gap. The public folder receives metadata, poster, selectable WebVTT captions and an inventory entry. A local entry still requires verified hosting before deployment. The changed-assets command fingerprints inputs and keeps verified unchanged records. Use the single-film command to regenerate a missing local file.

The verifier checks movie and caption timing, numerical handoffs, checksums, decode integrity, keyframe intervals and audio statistics. With no lesson IDs, the course audit deliberately requires all 48 records. The content-first build cannot pass that release gate.

Private build storage is bounded. Each job checks for at least 9 GiB free and warns at 1.5 GiB of cache. The queue stops starting jobs at 4.7 GB. Only its temporary job directory is removed automatically. Verify remote checksums and archive masters before reclaiming any completed work.

## Hosting and browser checks

A deployment uses the configured immutable release prefix or `VITE_FILM_BASE_URL`. Keep the final slash. A local development server looks in `.renders/web`. Playback obtains the timestamped transcript from local metadata and uses no credentialed media transport. Verify range responses and full file integrity before announcing a release.

```sh
npm run films:verify -- 06-03 --remote "$VITE_FILM_BASE_URL"
MM_TEST_URL=http://127.0.0.1:5274 node_modules/.bin/playwright test tests/browser/companion.spec.ts
```

The browser tests cover reading without a movie, a 24 mm bracket constraint, chapter bookmarks and controls, response persistence, keyboard seeking, continuous viewing, clip boundaries, retry and text fallback. The private proof tests require the local proof. A hosted release additionally needs live browser checks against its final URL. A file hash cannot establish browser playback.

The first local rail proof is 11,816,587 bytes over 130 seconds, about 727 kb/s including audio. At that example rate, one complete viewing per learner is about 1.18 GB per 100 learners or 11.82 GB per 1,000. A scenario of 48 equally sized viewings per learner would transfer about 56.7 GB or 567 GB respectively, before retries and overhead. These are planning estimates based on one proof. Replace them with inventory measurements when available.

## Attribution and limits

The project scripts, worked examples and descriptions are original. Their scientific references travel with each lesson. The voice uses [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) under Apache 2.0, with the [af_heart voice](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) and local sherpa-onnx synthesis. Model weights and speech runtime binaries are separate workstation dependencies. The source contains original procedural machine sounds and no music. Caption planning follows [W3C guidance on captions](https://www.w3.org/WAI/media/av/captions/). Questions interrupt a demonstration to invite a prediction or calculation. They never establish proficiency or create a graded attempt.
