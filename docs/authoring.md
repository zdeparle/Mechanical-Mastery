# Build a lesson around one decision

Choose a situation where plausible actions lead to measurably different outcomes. Establish what the learner can change, what stays fixed and how to decide whether an attempt worked. Check that the supplied facts determine the requested answer. If they do not, ask for the assumption or measurement needed to proceed.

## Preview or inspect one lesson

Use Node 24 with `npm ci` from the project root.

```sh
npm run lesson -- 06-03
npm run dev
```

The first command assembles `.cache/editions/06-03.json` directly from the course sources. It includes the full guide, a separate worked comparison and its changed condition, experiment presets, trial values, numerical conventions, written scenes, response-specific clues, both seed-zero assessment forms, additional examples for every setup those forms miss, coach questions and numerical checks, all three possible changes in the mystery fault, the inverse problem, practice pairings, evidence rules and source locations. The final experiment in each chapter adds the original and revised design briefs. Each includes the fixed conditions, a feasible example, a competing design, unrounded margins, a test that distinguishes two causes and the time of the critical event. The revision identifies the content in that snapshot. Keep it local because it includes reserved worked answers. To inspect all 48, run `npm run lesson -- --all`. Edit the source that owns the field, then regenerate. The browser build reads the same source files and loads only the parts needed for the current route.

Use the URL printed by Vite. Open `/lesson/06-03` for the guided experience, `/lesson/06-03/text` for the accessible article, `/lab/06-03` to test arbitrary inputs and `/watch/06-03?mode=read` for the written scenes. Try `/quiz/06-03` without help, then with a plausible wrong assumption. Use the production preview to inspect static HTML and offline behavior.

## Author’s template

The [typed guide](../src/course/teaching.ts) defines every field. Start with a copy of one guide in a scratch branch. Keep an unfinished draft outside the registered catalog. Fill in each of these decisions in order.

| Field group | What to write and check |
| --- | --- |
| ID, objective, prerequisites | Use a stable chapter and lesson ID. Name an observable decision. Add only prerequisite edges that explain a useful repair. |
| Encounter, prediction | Show the problem before naming its method. Write one credible competing prediction, a clue and the mechanism that distinguishes the outcomes. |
| Investigation | Refer to an actual control, its units, one baseline and one comparison. Describe the expected observation without requiring color, sound or movement. |
| Model | Define the system boundary, signs, units, valid ranges, singular cases, assumptions and how the model can fail. Keep the solver in a pure function. |
| Explanation, reason | Connect the observed effect to the equation. Give the learner a causal choice and a counterexample. |
| Example | Supply the brief, rough estimate, model choice, dimensional steps, interpretation and an independent limiting check. |
| Another case | Write a second independent calculation with different data and an explicit source. Change one condition and ask for the physical consequence. Check both solutions numerically. |
| Finish, setup | Leave one numerical step for the learner. Give a unit and tolerance. In another setup ask for the governing relation before arithmetic. |
| Assessment | Write ten distinct reasoning tasks with purpose, sources, allowed tools, form, seed, difficulty, tolerances, hints and worked solutions. Keep chapter and exam tasks reserved. |
| Reflection, glossary | Return to the first prediction. Ask what observation changed the learner’s view. Explain technical terms as used in this machine. |
| Written scenes | Give every change in the experiment a description and a matching preset. Include the governing source, license or permission for every external asset and original wording for explanations. |
| Verification | Add a numerical reference independent of the implementation, two-sided boundary cases and a keyboard path. Record both supported and first-try answers. |

Register a complete lesson through the [catalog](../src/course/catalog.ts), [guide loader](../src/course/book.ts), [rig registry](../src/rigs/index.ts), [reading trials](../src/course/reading.ts) and [item loader](../src/bank/index.ts). Reuse an existing chapter slot when revising the current 12 × 4 course. A genuine expansion requires updating the coverage targets, sequencing, test blueprints and validation together. Keep stable IDs for unchanged concepts. Change the appropriate content version when the key, interpretation or model changes. Leave the exact attempted question in existing learner records.

## Annotated example · Night shoot

The complete working example is the `06-03` record generated above. Follow these source locations to see why each field matters.

1. [Catalog](../src/course/catalog.ts) connects the decision to shear and moment, second moment of area and elastic deformation. A learner may enter directly. The links support a repair when evidence calls for one.
2. [Guide](../src/course/guides/06.ts) starts with the roofline drifting past a reference. A shot requires the lens at midspan. Removing the load or measuring at a support would miss the assignment. The follow-up asks why the stress ratio differs from the sag ratio.
3. [Beam solver](../src/rail/model.ts) and [rig](../src/rigs/beams.ts) model an ideal 1 m pin-and-roller span, centered 100 N load and 200 GPa modulus. Downward sag is positive. Reset the lens height after the unloaded section turns. A 40 × 10 mm solid rectangle has 3.125 mm of central sag. A 10 × 40 mm rectangle gives 0.1953125 mm. The 0.50 mm decision uses full precision.
4. [Independent checks](../tests/core/rail.test.ts) include off-center virtual work and reciprocity. [Guide checks](../tests/guides/lead.test.ts) cover both orientations and the final exercise. Each reaction remains 50 N. The outer-fiber distance quadruples while the second moment rises sixteenfold, so the peak stress magnitude drops from 37.5 to 9.375 MPa. Equal-wall square tubing is a useful counterexample.
5. [Reading trials](../src/course/reading.ts) feed both HTML and the live comparison. The learner can finish the 64 N case in micrometers or millimeters. The accepted displacement is 0.125 mm with a 0.0005 mm absolute tolerance.
6. [Question families](../src/bank/ch06.ts) distinguish a fixed-width assumption from confusing the stress and sag ratios. A numerical match supplies a clue. A single response cannot establish a misconception. [Evidence rules](../src/core/study.ts) separate assisted practice, first attempts and delayed independent application.
7. [Scene script](../media/episodes/06-03.ts) associates an explanation with the actual section, view and load position. A matching handoff keeps the comparison reproducible. The written edition can be checked separately from a rendered and published film.

8. [Coach comparisons](../src/course/coach/chapters/06.ts) connect the observed response to one further decision. The user can check the decision against a computed reading. Keep a neutral question for inconclusive evidence. The [selection checks](../tests/coach/guides.test.ts) cover these cases.
9. [Mystery faults](../src/course/faults.ts) ask the learner to infer a change from two recorded values. In the rail case, positions 0.25 m and 0.75 m give the same local drop. The force at A separates the explanations. When two changes match both readings, accept either as possible and ask the learner to identify every compatible setting before making another measurement. Verify each proposed input and every compatible answer in [the fault checks](../tests/core/fault.test.ts).

9. [Camera extensions](rail.md) are voluntary problems within the same skill. The [four entries](../scripts/rail-cases.ts) in `extensions` name every route, question, view, model and test. A new cut list or contact state belongs in these checks. Keep the course counts unchanged when adding an optional case.

## Validate and publish

```sh
node --import tsx media/manuscripts.ts --write 06-03
npm run check:media
npm run check
npm run e2e
npm run audit:source
```

The first command rewrites just the selected companion. The tests check each record against its sources, re-evaluate numerical cases, traverse prerequisites and check reserved pools. The production build writes the public articles, search index and inventory. The source audit examines Git’s staged files. See [model checks](rigs.md), [question checks](bank.md) and [reading checks](reading.md).

Keep work in progress on the preview branch. A successful automated test records a software check. Retain a separate review record for editorial or outside engineering approval. The current records have no human reviewer. A published movie needs a verified, versioned entry in the film manifest. Once media work resumes, `npm run film -- 06-03` rebuilds a single episode and `npm run films:changed` checks for changed sources. See the [film workflow](films.md) before rendering. The full publication command is `npm run audit:release`.

## Reviewing all assessment setups

The instructor file keeps both seed-zero examples in `assessment[].forms`. It also includes one item in `variants` for each additional setup reached by the [audit seeds](../scripts/seeds.ts). The 960 opening examples cover 728 distinct setups. This edition adds 202 more examples for 930 setups across the course. They illustrate the same 480 families. Each entry in `errors` names the setup, form and seed, so an editor can inspect the exact question that generated the response. Compare that key with `coach.setups` before reusing a clue across two different machines. A setup missing from the sample stops the content audit. No instructor file is served with the website.

The reviewer also records changed givens for the same setup in `conditions`. Check these when a proposed solution depends on a load position, sign or reference. The two forms, twenty consecutive seeds and two later seeds yield 21,120 checks across 480 families. There are 2,673 distinct scenarios. Answer order alone creates no new scenario. The diagnostic count remains separate from the practice and exam counts.

## Editing a short session

Start with two numbered rows in [the reading comparison](../src/course/reading.ts). The [short session](../src/course/shortSession.ts) chooses them with zero-based indices in presentation order. The row labels and all displayed quantities come from those original trials. Change one input or the sampling instant, keep the tracked unit fixed and ask a question the comparison can actually answer. Include the boundary conditions in the setup. Give the second question a short heading that leaves the answer open.

Use `shortSession` in the instructor file to review the exact settings, two row indices, measurements, warnings, first question and follow-up. Keep saved choices tied to the question they saw. A new measurement pair or changed meaning of a choice requires a new session edition and a reader for old records. Run `node --import tsx --test tests/core/shortSession.test.ts tests/reading/edition.test.ts` and `npm run e2e -- tests/browser/short-session.spec.ts`. See [Today](sessions.md) for the return paths.

## Editing a design comparison

For a chapter closer, check `design.briefs` in the instructor edition. It includes the proposal edition, both input sets, required settings, the ranking values, quantity check and the test that distinguishes the explanations. The `adjustment` entry supplies a separate failing setup and identifies all passing marks for the named control. Recompute these from the same brief after changing a limit. A scan establishes the marked set only. Any assertion that a continuous solution is impossible needs an independent argument, as in the triangular braking pulse. Run `node --import tsx --test tests/design/*.test.ts` before publishing the change.

## Semester courses

Use the [course publishing guide](degree.md) for weekly lessons, pairs of assessment forms and checked Python examples. Publish a week only when its assumptions, questions, example calculations, assignment review and reading targets have all been checked. Keep a separate calculation for numerical keys. Run `npm run courses:index` after an edit and include the generated manifests. Previously issued exam versions remain available so that a test in progress still has its original questions.
