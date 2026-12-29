# Guides

A chapter file lives at `src/course/guides/01.ts` for chapter 1. Write a default export with four guides in order, using `import {decide as d, type Guides} from '../teaching'` and `export default [...] satisfies Guides`. Each guide uses the actual rig in src/rigs. The UI opens on the encounter and prediction, lets the learner change one input, then reveals the full model, explanation, worked case, fading exercises, independent questions and a reflection. The model's own formula is typeset separately. The reader should be able to follow the extra worked steps independently using plain Unicode symbols. Keep notes idiomatic, with one short thought per step.

Author one or more assertions for each worked case and each finish answer in `tests/guides/01.test.ts` or the corresponding chapter path. Use an independent relation, inverse check or tabulated result with explicit assumptions and tolerances. Ensure every finish entry accepts the supplied unit under `parseQuantity`. The unit can be empty for a pure number. The right answer of a decision may appear first in source since the UI varies presentation order. Avoid revealing a particular item from the reserved bank. Use Markdown notes only in this document. Lesson strings are plain text. Use the reader’s own units, varied voice, direct observations and an action. Avoid stock transitions, hype, semicolons and explanatory colons.

## Checking an investigation

Run `node --import tsx --test tests/guides/*.test.ts tests/core/stepFeedback.test.ts tests/reading/articles.test.ts` for the teaching path. These are local calculation and text checks. They do not produce film, browser screenshots or evidence of learner performance.

- Keep the prediction about what someone could observe. The first camera decision asks where the lens will dip. The section change belongs after that choice.
- Give the exact conditions of an example. A stopped recording can hide the rest of a brake stroke. A single coordinate cannot distinguish an outward crossing from a return. Identify the interval, body or boundary before stating a rate, force or energy balance.
- Name an actual control and its reading. Time fractions use the run slider. Prefer an end reading when the desired time falls between slider steps. For a 40 s cooldown sample, set the record length to 40 s and read the endpoint.
- Keep practice self-contained. A learner may open practice directly with the example folded. Supply the quantities, signs and idealizations needed for that one step, including a rounded earlier answer if it is an input. Avoid referring to unprinted dimensions or settings.
- Use a new setup question after the calculation. Pair a plausible alternate model with a clue that distinguishes it. In an opening joint the contact state determines which stiffness relation still applies.
- Check what happens at a boundary. Identify the last point where the model describes the apparatus. The computed onset of slip gives no stopping distance after slip.

## Evidence in this revision

The chapter tests compare worked results with independent relations and accessible experiment settings. Chapters 01, 04 and 06 share `lead.test.ts`. Additional full-control trials are in the chapter tests and `trials.test.ts`. The practice suite takes its numbers in order from the visible question and computes the expected answer in the requested unit. If a quantity moves, update the corresponding relation in `practice.test.ts` and verify the result independently. The parser cannot check the meaning of a sentence. Re-read sign conventions, named conditions and the alternatives before accepting a changed question.

The editorial pass corrected the difference between a reversal and crossing the origin, a false comparison of ramp durations, recovered versus permanent strain, the right-hand convention at a point load and the need for matching initial states in a path comparison. It also checked the zero-emissivity boundary and distinguished a simulated fixture’s admissible coefficients from production spread. These are authored teaching examples with automated numerical checks. Physical qualification and independent human review remain separate.

## Calculator cases

Each entry in `src/course/targets.ts` asks for one unknown setting with the other controls at their defaults and playback at the end. Keep the reasoning under `interpret` so the estimate can come first. Choose an actual scalar input and an output metric with a known unit. Keep full target precision in the data and use natural rounding in the question. Ask for both settings when two branches can give the same reading.

For example, the flat camera rail reaches the same sag beneath the camera at positions 0.10 m and 0.90 m from the pin. The moving load exchanges the support reactions. Measuring two points on a rail under a stationary camera is a different experiment.

Run `node --import tsx --test tests/guides/targets.test.ts tests/core/calculator.test.ts`. The first suite checks an independently calculated setting against the forward model, enumerates the visible dial steps and retries the readings in the available units. The second checks search behavior, including turning points, discontinuities and the expected solution counts for these cases. A numerical search can miss a narrow or disconnected branch for a custom target.

## Another case

Each lesson has a second worked problem in [the comparison chapters](../src/course/bridges). The guide and the print article use the same edited text, arithmetic, question, clue, explanation and source. The question changes one physical condition after the calculation. At the shelf, for example, a gauge reset changes what the instrument reports. It leaves the first 0.60 mm of bending in place. The new point load moves the shelf another 0.48 mm. The answer depends on whether the question asks about the gauge or the bare shelf.

Open `/lesson/06-03?step=worked#case` for the machine and `/lesson/06-03/text#case` for paper. The machine shows the learner’s own settings with a separate label. A shelf calculation never moves their carriage. Where a previous decision is helpful, the comparison links to its governing model. Search includes titles only. The paper route works with JavaScript disabled.

Write the scene with all the data needed to decide. Include an estimate, two or three worked steps, a check and an explicit source. In the follow-up supply two physically plausible outcomes, one clue and the changed-condition calculation. Review both against the problem bank. Avoid giving away a reserved exam response. For changes that would alter the sense of a saved reply, increment the worked record version and preserve the original prompt and choice.

Run `node --import tsx --test tests/bridges/*.test.ts`. The chapter checks independently recover the printed results and alternate conditions. The reading check confirms the authored fields and deep links. Use `tests/browser/worked-case.spec.ts` with the reading and offline browser suites to check focus during a delayed script load, keyboard choice, clue, return and a saved reply.
