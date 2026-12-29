# Two runs in five minutes

Open [Today](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/today) and choose **5 minutes**. On a fresh build-first desk the first task uses the camera rail. If you left another experiment open, Today can use it for the next decision. Your free-play settings stay separate.

## What the learner sees

1. Read the setup and choose a prediction or **I don’t know yet**. This is practice. Nothing in the prediction or follow-up changes an assessment score.
2. Run the first case. The second column stays empty until you select its case. On a phone the quantities run down the page, with the same unit on both sides of each row.
3. Compare the two runs. The emphasized row addresses the prediction. Other readings can rule out an alternative explanation. Physical limitations appear with their trial labels.
4. Open the optional second question. Keep a field note or save either run in the notebook. Choosing the other run lets you save it separately. Each saved reading has its own settings, replay position and copy of the note at the instant of saving.
5. Finish the session. Its recap retains the original choice, measured values, checked follow-up and field note. Reopen the runs from the recap, Workshop, Progress or the notebook. A 15- or 30-minute plan can also include scored questions and due reviews.

## Three examples

| Lesson | Prediction | Evidence | Follow-up |
| --- | --- | --- | --- |
| 02-04 | Can a revised command cover 2 m in four seconds? | Holding the acceleration bound at 0.55 m/s² and increasing the speed ceiling from 0.70 to 0.90 m/s raises the farthest legal stop from 1.80 to 2.00 m. | The unchanged three 0.70 m/s markers still require excessive acceleration and 2.10 m of travel. |
| 06-03 | Will rotating the same rectangular bar meet the 0.50 mm limit? | The deflection drops from 3.125 mm to 0.1953125 mm. Both 50 N support reactions stay constant. | The outer fiber moves four times farther from the neutral axis. The peak stress falls by four even as sag falls by sixteen. |
| 07-01 | How does the reversal affect the head position? | The recorded points at 0.20 and 0.40 s lie equally far from the reversal at 0.30 s. Their positions agree, while their velocities have opposite signs. | At the instant of zero angular velocity, the commanded angular acceleration is still −600 rpm/s. |

## Records and return paths

The first edition used the main lesson’s prediction and allowed a choice from all of its reading rows. Those records lack a trial edition and reopen with the same prompt, answer key and row order. New plans use `trial.edition = 2`. The two indices saved with a learner’s predictions denote the first and second **displayed runs**. The instructor’s `study.pair` maps them to the source rows. An unknown edition is set aside by the existing recovery path.

The two editions share the agenda key. The edit handler reads the latest plan before applying a change. It rejects a delayed update for a finished task or another plan. Once the readings become available, a stale field edit cannot replace the initial prediction. The same rule applies to a checked second response. Sequential changes from a second open tab preserve both saved run IDs. Independent devices editing the same record while offline still use the account’s [record conflict policy](continuity.md).

A link with `at=reading` opens the working copy at the recorded fraction. Later changes to that copy persist through reload. **Restore the recorded reading** loads the original settings and position. The free experiment and assessment record remain separate. A saved chapter design and the opening shot retain full playback.

The written demonstration follows the same rule. A link such as `/watch/04-02?chapter=4&mode=read#scene-4` brings the learner back to the question, their first response and any revision. Moving one step updates the scene fragment. The player can restore the new section even when the entry query names an earlier one. When comparing an example with a learner’s run, every reading keeps its own units. A panel displaying 1,800 mm can sit beside one displaying 1.8 m. A quantity available in only one run stays visible, with an explanation for an unavailable entry.

## Choosing the next comparison

The suggested experiment comes from the active profile. A lesson, lab or design left open keeps its place. Refresh follows a recent placement recommendation or a missed idea when one is still worth investigating. Selecting a subject changes the experiment and its follow-up questions. The review queue still reflects the learner’s record.

A five-minute plan can include one recall, a fifteen-minute plan up to two and a thirty-minute plan up to three. A longer plan adds practice. A thirty-minute plan also includes a lesson quiz. A saved plan keeps the steps, order, prompts and subject it started with.

The [workshop sequence](../src/course/experiments.ts) starts with the rail, where a single quarter turn changes the shot. The next comparisons widen the cap of a beam, inspect a cut near a wheel and move a lamp beyond a roller. Foundations follows the course order, giving priority to subjects with demonstrated prerequisites. A learner can [choose a different subject](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/today#experiment-04-02) at any time.

A comparison leaves the rotation only after the learner predicts, sees both readings, interprets the result and finishes that step. A skipped experiment or a plan that still contains the earlier question stays eligible. Once the available comparisons have all been tried, the oldest one comes back. An optional quiz from the notes can collect independent evidence. A comparison on its own changes no score or review date.

## Opening the same step twice

Each answer sheet in a plan carries the originating session and step. Two tabs can load the same questions at once. Where the Web Locks API is available, they take turns linking a sheet to a step. While holding the lock, each tab reads the stored agenda again in case the previous tab’s update is still in transit. Opening a sheet for a different profile or a step that has since been skipped is canceled. When a sheet reached storage just before a tab closed, that same sheet can be linked again with its previous answers.

Local locking applies within one browser profile. With no shared lock, tabs still check the latest available record before writing. Separate devices making offline edits follow the [account conflict rules](continuity.md).

## Verification

[The independent numerical cases](../tests/core/shortSession.test.ts) check 96 readings, their units, normalized inputs and the single difference in each trial. Forty-three change one control and five compare two instants. The checks include signed acceleration and travel, gauge pressure and a powered cooldown. They also exercise old records, invalid choices and delayed edits.

[Browser tests](../tests/browser/short-session.spec.ts) use the keyboard, two open tabs, a narrow screen, two saved runs, a changed replay and a return to an older plan. [Written demonstration checks](../tests/browser/companionReturn.spec.ts) include a section change, saved revision, mixed units and return from a paused run. The preview check uses two separate browser profiles and deletes its disposable account at the end. These are simulated data and software tests. No learner outcomes or hardware test results are inferred.
