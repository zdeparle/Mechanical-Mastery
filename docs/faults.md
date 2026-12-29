# Finding a change from two readings

Open [the camera case](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/practice/fault?case=s06-03) on the protected preview or visit `/practice/fault?case=s06-03` locally. The page is a diagnostic exercise. It uses the same SI models, assumptions, display units and rounding as the experiments. All records are simulated.

## How a case works

The reference run uses one rig’s defaults. Exactly one of three specified changes produced an unlabeled record. The exercise asks which changes are **consistent** with both displayed readings. A possible answer can include more than one change even though exactly one happened.

Test an alternative to see its predicted readings. You can also reason from the reference before opening the second channel. A mismatch identifies the first channel that contradicts the proposal. Omitting a viable explanation prompts another test. If multiple explanations fit, choose an extra measurement that can actually separate them. A measurement counts only if its displayed values would differ. The program checks the proposal before revealing a reading. Name the cause, then compare that reading with the value required by the other setup. You can also ask for the worked diagnosis.

Open **What the model assumes** for the physical limits, equations and any extra information needed to reconstruct the readings. The last digits of the gas examples use a longer value of the gas constant. In the expansion case the four simulated fixture observations stay fixed while you test the production design.

At the camera rail, the local drop is the same at one-quarter and three-quarters of the span. The left support reaction is 75 N in the first case and 25 N in the second. At the printer pulley, another 0.10 kg at a 10 mm radius adds exactly 10 kg·mm² of reflected inertia. Increasing rotor inertia by that amount gives the same acceleration and total inertia. Weighing the moving load separates the two.

## If one channel fails

After closing the case or opening its worked diagnosis, expand **What if a channel failed?** Start again with all three changes. Keep one displayed reading, then decide whether to stop, recover the missing channel or inspect a setup value. The first choice of channel leaves the most possibilities open. Switch channels to test the reverse situation.

The exercise accepts any single check that distinguishes every remaining trial at the displayed precision. When one trial already fits uniquely, an extra check could confirm it but is unnecessary for identification. The follow-up is temporary. It leaves the recorded conclusion and field note untouched.

## What gets saved

- Each independent skill is eligible on Monday in the learner’s local calendar. A weekly record is fixed on first opening. Further progress leaves that week’s case alone. Recorded cases stay accessible in Previous cases.
- A learner can try any skill from its Progress page even with no independent results. A manual link always opens the same sample for that skill on a fresh device. The manual set includes every ambiguous pair and spreads the 48 changed entries evenly across A, B and C. A saved record always keeps its original entry, including earlier A drafts. Opening a sample waits until your first edit, trial, recorder action or field note to create a new record. This leaves existing work free to arrive during sync. Weekly selection stays separate.
- Selected changes, trials, the extra measurement and completion are stored in `fault:` records. A field note is a separate notebook entry. Saving a replay creates a new lab run and leaves the ordinary free-play controls alone.
- The case does not write a grade. Its worked solution, notes and replay cannot produce evidence of independence or retention.

## Reviewing a case

The [catalog](../src/course/faults.ts) names the two quantities, three control edits, machine story and physical explanation. The [case model](../src/core/fault.ts) checks the displayed values. Equal-looking results must receive the same treatment. The [numerical tests](../tests/core/fault.test.ts) also confirm that intentionally tied cases agree at full precision to numerical tolerance. A tie introduced solely by rounding would fail the audit of intended diagnoses.

The [independent arithmetic checks](../tests/core/fault-arithmetic.test.ts) reconstruct the reference and three trials for every case from the printed settings. The checks compare 384 channel values and units at recorder precision, including the given fixture observations, the Darcy factor and the transient vibration bound. These checks cover the four setups in each diagnostic. The full control ranges are tested separately in the lab suite.

Run `node --import tsx --test tests/core/fault*.test.ts` for 48 cases, three possible changes in each and eight candidate subsets per change. Nine cases contain a pair that needs an extra measurement. The [channel tests](../tests/core/fault-channel.test.ts) withhold each of two readings for every one of the 144 possible changed setups. Of the 288 situations, 208 have just one remaining explanation. In 44, recovering the lost reading can resolve the ambiguity. In 36, even the complete log needs a separate check. These counts describe the exercise set.

Run `npm run e2e -- tests/browser/fault.spec.ts tests/browser/fault-reasoning.spec.ts` after a build to exercise the keyboard, reload, saved lab, notebook, wrong measurement, accessibility and narrow-width journeys.
