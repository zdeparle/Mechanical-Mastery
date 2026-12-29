# Answers over time

A correct answer on another topic can be useful without showing that an earlier error was resolved. Progress offers two ways to inspect the difference.

## Compare a missed step

In **Where did I improve?**, choose a skill. The page opens **What changed?** with the latest comparable answers first. Expand a pair to see each saved question, assumptions, original figure where present, response, worked solution and date. The two questions can require different quantities. On the wrench, the first might ask for the moment and the second for the angle. It is the projection of the force that connects them.

- The [mistake notebook](retrieval.md) supplies first misses and directly comparable later successes. A previous hint, a marked guess, an exposed response or a second attempt on the same question cannot produce a pair.
- A fresh version of a familiar calculation is labelled as the same setup. A different setup by itself makes no claim of long-term retention.
- A saved answer can address several notebook entries. The examples use each later answer once, paired with its most recent comparable miss. The notebook retains the full history. A personal resolution changes visibility there only.
- Two answers handed in together cannot demonstrate a recovery. A conflicting batch, a later comparable setback or a future date removes a pair from the current examples. A later independent check can restore it.

This record shows what the learner answered under different conditions. It cannot establish why an answer changed or measure the effect of a particular activity.

## Inspect a milestone

Open any independent skill. **Which answers established independence?** shows a qualifying application and another problem family from the evidence available when the skill first qualified. A submitted test can supply both together. After retention, the same disclosure adds the fresh application from a later session at least a week afterward. Revisit dates and the original answers remain available separately.

The [selector](../src/core/learningChanges.ts) reads the existing [evidence](../src/core/study.ts) and [notebook](../src/recovery/cases.ts). It neither regrades a historical answer nor schedules another review. The [unit checks](../tests/core/learningChanges.test.ts) cover missing clues, partial answers, repeated misses, tied times, guesses, assistance, duplicate records and delayed transfer. The [wrench](../tests/browser/notebook.spec.ts) and [rail](../tests/browser/evidence.spec.ts) browser paths exercise the two disclosures.
