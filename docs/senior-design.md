# An archive scanner in two terms

A clerk indexes the drawing. A technician reads it. A custodian has to account for the sheet. To any one of them, a perfectly sharp image under the wrong number is a failed job.

Begin with [the project charter](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/01) or [the second-term build record](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/01). These are project courses within a self-study sequence. The people, specifications and measurements are fictional. Work with the supplied facsimile scenarios and simulated records. The exercises require no purchases, powered tests, access to an archive or personal information.

## The drive through the project

How does a change at the motor show up on a scanned image? Each week starts with one machine design question. The sequence uses Richard G. Budynas and J. Keith Nisbett, *Shigley’s Mechanical Engineering Design*, 11th edition, McGraw Hill, 2020. It draws from all twenty chapters in the order the project raises the questions. The [first-term reading list](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1#books) and [second-term reading list](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2#books) link to the relevant sections.

In the first term, turn the archive’s workload into a drive specification. Work back from the carriage to a screw, belt or gear, then follow the reactions into the bearings and bridge. Compare the effects of shaft twist, braking, fits and support assumptions. Revisit the original service requirement when a satisfactory part still gives an unsatisfactory scan.

In the second term, check how the assembly changes under heat, slip, repeated loading and manufacturing variation. Separate material properties from fixture compliance. Track the changes to preload, contact stress, fatigue and bearing life. Bring belt stretch and shaft rotation into [one position budget](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/14#problem-5) before making a release recommendation.

For a first example, read [how the tooth force loads the bearings](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/06#idea-5). Mark the pitch point and the line of action. Which component can produce torque? Work the example, then solve problem 5 from the new givens. Problem 6 changes the design condition. Add the effect on your bearing choice to the notebook.

The examples, figures and problems use original scenarios. A trial dimension belongs to its question. Record the configuration before using a result elsewhere. Physical performance still needs test evidence. The [calculation checks](../tests/weekly/drive.test.ts) use an independent expression or unit conversion for each design problem. The notebook includes a source reference and a prompt beside each decision.

## Keep the design record

Before committing to a design, [trace the signal from the encoder](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/04#margin-note). Sketch where it measures rotation and mark where the nut drives the carriage. If the motor turns but the nut slips, which instrument would catch the error? Compare your answer with the reasoning beside the reading. Use the second margin field for the measurement you would add.

Each of the 28 weeks offers this comparison for its own engineering decision. The reading note is a place to try an argument. Move a conclusion into the project notebook with the requirement, evidence and reason for accepting or rejecting the change.

Your original predictions, forecasts and reports are searchable in the notebook and included in the personal text download. A forecast can be a draft until you open the next trial. The notebook then uses the text from the time of the reveal, even if another device still has an older draft.

Use **Log this decision** in an assignment or open [the project notebook](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/senior-design). **Your work** is the same draft in both places. Record the revision, decision, assumptions and the observation that would change your mind. Link the entry to every requirement it affects. Search the weekly log for a rejected idea or failed trial. The eight investigation weeks also bring in the prediction and report from that investigation.

Choose D1, B1, B2, B3 or your alternative in **Configuration**. Open a requirement to enter the controlling observation, its source and the conditions it covers. Read the numerical check, then explain your judgment and identify any missing test. Only the current observation is shown in that row. Keep earlier trials in the weekly log. A supported measurement at one condition cannot establish complete coverage of a wider claim.

Try [the final heating check](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/senior-design?step=28&build=B3&row=R5#evidence) alongside [the defense assignment](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/14#assignment). Use the two-sided uncertainty on the reading and a separate upper allowance for the peak between samples. State what measurement could settle the comparison.

Each configuration keeps a separate matrix and recommendation. Use **Download my notebook** for a text copy of both terms, including the evidence and your defense. **Print blank worksheet** gives you a clean review packet to use with a peer. The written defense is self-assessed.

| Review | What to bring | What the reviewer can challenge |
| --- | --- | --- |
| [Need and requirements](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/02) | A station timeline, the seven acceptance rows, their owners and observable outcomes | Can a fast acquisition still leave a slow station? |
| [Concept selection](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/06) | Feasibility screens and a sensitivity check on the preference ranking | What would bring the second option back into contention? |
| [Preliminary review](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/07) | The functional interfaces and a common set of operating conditions | Are the exposure, trigger and time budgets compatible? |
| [Design review](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/14) | Controlled definition D1, error budget, faults and independent test plan | Which change would invalidate a prior result? |
| [Test readiness](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/07) | As-run configuration, instrument checks and a rehearsal with a known failure | Would the procedure detect the defect it is meant to find? |
| [Change review](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/11) | B2 discrepancy record, competing hypotheses and predicted B3 response | Does the new evidence support the proposed cause or only the correction? |
| [Final defense](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/14) | An evidence matrix, service record, decision, dissent and retest plan | Which statement would you refuse to sign, and why? |

## Read the reference drawing

The field is 600 mm in X and 400 mm in Y. The sheet stays still. A bridge carries a line sensor along X. One sample represents each cell center. At a pitch of 0.100 mm, 6,000 rows cover X and 4,000 samples cover Y. The first X center is 0.050 mm from the near edge. The last is 0.050 mm inside the far edge.

For the nominal move, each 0.25 m/s² ramp reaches or leaves 50 mm/s in 0.20 s over 5 mm. The two ramps sit outside the 600 mm image field. A 610 mm commanded move therefore takes 12.4 s. A serial 4 s file check would bring that estimate to 16.4 s. These choices are design predictions. They leave open the actual timing, available stroke at other speeds and the response to faults.

| Row | Condition | Evidence needed |
| --- | --- | --- |
| R1 | Cover the field at a nominal pitch no larger than 0.100 mm along either axis. | Log expected locations, exposures, stored rows and the field convention. |
| R2 | Keep the magnitude of registered X error within 80 µm at every prescribed mark. | Freeze calibration before using an independent chart. Preserve signed residuals. |
| R3 | Limit travel during each exposure to 25 µm. | Align exposure gates and position history. Bound between-sample motion. |
| R4 | Allow at most 18 s from a valid start at rest to both parking and successful file verification. | Record the later completion event. Return belongs to R7. |
| R5 | Limit peak local rise on the sheet to 2 K above its initial temperature. | Account for hot spots, lag and repeated exposures. |
| R6 | Identify twelve designated marks unaided under the agreed viewing procedure. | Save the first response independently of any recovery. |
| R7 | Accept 36 correctly linked sheets in a designated 54 minute block. | Account for loading, review, returns, retries and abandoned work. |

Apply the reference conditions of 20–24 °C ambient and flat disposable facsimiles. Alternate builds and laboratory cases state their own inputs. A local change to a classroom case never rewrites the reference specification.

## Eight data investigations

Before opening a review, record a prediction and one observation that would make you reconsider. Save the observation table, calculations and report with the article identifier. Use the indicated comparison or reserved rows to try to disprove your model.

- Trace [queue overflow](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/lab-04) and ask what the average data rate hides.
- Challenge a [concept ranking](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/lab-06) when a third operating condition appears.
- Estimate [heat accumulation on a repeat scan](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/lab-10).
- Find a [delayed exposure](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/lab-13) without fitting away the delay.
- Test whether a [matched set of components](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/lab-02) still permits free interchange.
- Check the [motion of a vibrating head](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/lab-05) between sampled points.
- Separate [repeatability from registration error](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/lab-08).
- Compare [two workflows](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/lab-12) without hiding a difficult batch in the average.

## Interpret the test record

In [Senior Design II, Midterm B](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/mid-b), question 11 separates instrument offset, change in offset and uncertainty in a single measurement. Mark the signed references on a common vertical scale. Take each final reading minus its initial reading before comparing the magnitude of the change with the drift limit. Treat the two blocks separately. The uncertainty interval for a trial is a different check.

After submission, open the solution to follow the week’s reading back to the scanner drive.

## Make a defensible decision

For each upper limit, compare the full supported interval with the limit. If its upper endpoint meets the limit, this observation supports a pass. If its lower endpoint exceeds the limit, this observation establishes a failure. If the interval crosses the limit, keep the comparison open. Missing, inapplicable and unresolved evidence need different follow-up. Never add margins in different units.

A missing observation can prevent acceptance while leaving a specific failure clear. One measured pitch above 0.100 mm rules out the proposed scan. If parking alone took at least 18.2 s after accounting for timing error, the 18 s deadline was missed regardless of the file timestamp. If the observed temperature rise exceeds 2 K even at its lower bound, a missed peak could only strengthen that conclusion. Try the converse in the notebook. A quick parking time alone says nothing about when the file was verified. Leave the claim open until both events have evidence.

Check that the selected article satisfies each claim in the same configuration. Explain how one adverse observation changes the recommendation. Distinguish an acceptable simulated case from any claim about real equipment, real users, conservation, or physical safety. A responsible decision to withhold release is a valid project result.

## Choosing a drive and testing the prediction

[Open the drive study](/courses/senior-design/drive). Select a solid shaft, a pulley and a pair of bearings. The belt pulls outside the span between the bearings. Sketch the load path first. If both reactions in your calculation point up, check the moment about the bearing beside the pulley. Keep the sign in the force balance and take the magnitude for a radial bearing load.

The [design record](../src/degree/project/assembly/record.ts) keeps the first calculation and any use of the method beside the configuration. At 30 N, six of the twelve arrangements clear the modeled limits. Changing the cable route raises the pull to 36 N. Only three of those six still meet every prediction. At fixed belt speed, a larger pulley slows the shaft and extends the calculated bearing life in hours. It also demands more torque and converts the shaft angle into a larger linear error.

Suppose you chose the 14 mm shaft, 25-tooth pulley and H bearings. The position calculation leaves 6.41 µm of margin under the higher load. The supplied observation is −76 ± 6 µm. Part of that interval lies outside the permitted ±80 µm, and the observation interval misses the signed prediction interval by 2.41 µm. Hold the decision open. Describe a repeat measurement that could distinguish a fixture error from an omitted compliance. Two cheaper arrangements have supporting observations. All test data in this study are simulated.

### Setting the camera trigger

The [first integration assignment](/courses/capstone2/01#assignment) asks where the camera collects light. At 50 µm/ms a 0.20 ms delay and half of a 0.40 ms exposure put the center 20 µm beyond the trigger. Getting the first center at 50 µm would require a trigger at 30 µm, halfway between two encoder counts.

Choose a fixed count offset or alternate the offset. A fixed offset preserves the 100 µm pitch with a constant 2 µm displacement. Alternating it gives 96 and 104 µm gaps. The shorter gap demands 520.8 triggers per second. Clearing the 530 Hz limit leaves the spacing error to resolve. Check the last of the 6,000 rows as well as the first pair.
