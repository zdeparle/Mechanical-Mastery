# Finding a change from two readings

Open [the camera case](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/practice/fault?case=s06-03) on the protected preview or visit `/practice/fault?case=s06-03` locally. The page is a diagnostic exercise. It uses the same SI models, assumptions, display units and rounding as the experiments. All records are simulated.

## How a case works

The reference run uses one rig’s defaults. Exactly one of three specified changes produced an unlabeled record. The exercise asks which changes are **consistent** with both displayed readings. A possible answer can include more than one change even though exactly one happened.

Test an alternative to see its predicted readings. You can also reason from the reference before opening the second channel. A mismatch identifies the first channel that contradicts the proposal. Omitting a viable explanation prompts another test. If multiple explanations fit, choose an extra measurement that can actually separate them. The program checks the proposed measurement before displaying the result. Conclude with the change that fits all available evidence.

At the camera rail, the local drop is the same at one-quarter and three-quarters of the span. The left support reaction is 75 N in the first case and 25 N in the second. At the printer pulley, another 0.10 kg at a 10 mm radius adds exactly 10 kg·mm² of reflected inertia. Increasing rotor inertia by that amount gives the same acceleration and total inertia. Weighing the moving load separates the two.

## What gets saved

- Each independent skill is eligible on Monday in the learner’s local calendar. A weekly record is fixed on first opening. Further progress leaves that week’s case alone. Recorded cases stay accessible in Previous cases.
- A learner can try any skill from its Progress page even with no independent results. The sample has its own state and leaves the weekly investigation intact.
- Selected changes, trials, the extra measurement and completion are stored in `fault:` records. A field note is a separate notebook entry. Saving a replay creates a new lab run and leaves the ordinary free-play controls alone.
- The case does not write a grade. Its worked solution, notes and replay cannot produce evidence of independence or retention.

## Reviewing a case

The [catalog](../src/course/faults.ts) names the two quantities, three control edits, machine story and physical explanation. The [case model](../src/core/fault.ts) checks the displayed values. Equal-looking results must receive the same treatment. The [numerical tests](../tests/core/fault.test.ts) also confirm that intentionally tied cases agree at full precision to numerical tolerance. A tie introduced solely by rounding would fail the audit of intended diagnoses.

Run `node --import tsx --test tests/core/fault.test.ts` for 48 cases, three possible changes in each and eight candidate subsets per change. Nine cases contain a pair that needs an extra measurement. Run `npm run e2e -- tests/browser/fault.spec.ts` after a build to exercise the keyboard, reload, saved lab, notebook, wrong measurement, accessibility and narrow-width journeys.
