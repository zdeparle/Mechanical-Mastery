# Reading edition

The public route for a lesson is `/lesson/07-01/text`, with the lesson ID replaced as needed. The initial article and the interactive version share `src/views/ReadingArticle.tsx`. The guide supplies the encounter, questions, worked case, optional practice, reflection and glossary. The rig supplies the analytical model, signed quantities, limitations and references. The experiment in the article is a deterministic simulation. The worked case can use other conditions.

With scripting off, the public article includes native disclosures for every control setting, feedback, derivation, clues and solutions. Equations use MathML. The interactive version also lets learners load an exact trial, change controls, scrub the trace, inspect sample tables and keep an observation for reflection. Opening the text alone starts no animation. Guided checks use the existing study record. They cannot earn independent or retained status.

## Author a comparison

1. Add a study to `src/course/reading.ts` for the same ID as the guide. Choose a question a learner can resolve from two or more short trials. Vary one physical condition at a time where possible. State any change of model or boundary explicitly.
2. Supply the metric keys in display order. Every row must expose each metric. The table obtains its signed value, precision and unit from that trial. This matters when a control changes the unit, as on the encoder in 01-01.
3. For each row supply a label, sparse input overrides in the control's units and optionally a trace fraction from zero to one. Omitted controls take rig defaults. Omitted fractions mean the end of the trace. The fraction is a position in the experiment, which can sweep a load or a temperature instead of time.
4. Write the interpretation in terms of the physical mechanism. Check that the table leaves a meaningful step for extra practice. Check both the text edition and Today's brief investigation. They share the case order and interpretation. Existing daily records identify cases by position, so preserve published positions or migrate the saved records.
5. Add an independent calculation in `tests/reading/trials.test.ts`. Express the check in the displayed units and compare unrounded values. Use a second derivation, a conservation law or a hand-checkable limiting case. Calling the production solver again is only a replay check.

For example, 07-01 uses positive rotation to advance a 12 mm radius belt. A ramp from 180 rpm at −600 rpm/s reaches zero after 0.30 s. That is three quarters of the 0.40 s recording. The advancing triangle has area 0.45 turns, placing the head at 0.45 × 24π mm. The final tenth of a second subtracts 0.05 turns. The 0.20 s and 0.40 s rows show equal positions and opposite velocities. A final-position reading alone would miss the reversal.

## Check changes

Run `node --import tsx --test tests/reading/*.test.ts` for the independent calculations, input availability, text equivalents and actual script-free markup. Run `node --import tsx media/manuscripts.ts --check --all` after changing a rig or companion. The latter checks text and numerical examples without synthesizing audio or making films.

With a development or preview server already running, set `MM_TEST_URL` to its local origin and run `npx playwright test tests/browser/reading.spec.ts`. The suite visits the reading routes at phone width and exercises the saved study, guided handoff and keyboard controls. A separate test loads the public article body directly with JavaScript disabled. It checks native disclosure behavior independently of the host. Verify the published HTML and HTTP routing separately when reviewing a deployment.

## Two drawings for each worked example pair

Consider the rail and the shelf in lesson 06-03. On the first drawing a 100 N camera stays at the center of the same steel rail as the section turns. On the second, the section stays fixed. The learner must decide whether a 192 N box and a distributed load of the same total weight give the same midspan sag. Give each example its own dimension lines, load placement and supports.

The 48 [pairs of drawings](../src/course/plates) appear beside the corresponding givens, before the estimate or the clue. Each figure has a written caption with the givens needed to interpret it. The model under investigation can have other settings. Keep its current readings out of these drawings. The second problem opens under **Another case** or through a direct link ending in `#case`. The same drawings appear in the script-free article and on paper.

[Content checks](../tests/guides/plates.test.ts) cover both illustrations in all 48 lessons. [Browser checks](../tests/browser/reading.spec.ts) open each article at 320 pixels, inspect the first figure and open the second with the keyboard. When editing a question, check the dimensions, labels, caption and drawing separately against its text.
