# The mistake notebook

A wrench is 0.30 m long. A 100 N pull acts at 30° to the handle. A response of 30 N·m fits a calculation using the full pull. The learner might have missed the angle, copied the wrong number or interpreted the picture differently. The entry suggests checking the force component and lever arm. It keeps the actual response, diagram, feedback and worked correction.

A later question asks which pull angles could produce a given moment. That question can test the same projection in reverse. A correct first answer without help is evidence for that step. A correct answer about a couple, even in the same lesson, leaves the projection open. A learner can compare the two saved problems and both responses.

## Using the notebook

Open `/mistakes`. Narrow the list by chapter, possible cause and evidence. For example, choose chapter 04, then “Marked certain” to find wrong answers the learner felt sure of. “Same clue on two tasks” requires two distinct tasks. “Skill review due” follows the existing schedule. An entry can qualify for several filters.

Open a saved answer with its disclosure button. Check the original wording, assumptions and response. A revision retains the first graded answer where available. A missing first answer stays missing. “Worked correction” opens the original solution. “Show the governing idea” opens the corresponding lesson, and the lab link goes to its experiment.

“Try again” starts one untimed problem. When several entries match the filters, the notebook also offers a short set with at most one problem per skill and three in total. Each choice names the work, cites the original entry and explains what the new question can check. The time estimate uses the published reading and solving allowance. The sheet has no deadline.

“I’ve resolved this” hides the entry and preserves every answer. Select “Include resolved entries” to bring it back. “Reopen” removes the personal mark. Neither action awards evidence, changes a due date or edits the saved response. The personal note belongs to this attempt alone.

The chapter, cause and evidence controls use labeled native selects. The disclosure summaries, buttons and checkbox use ordinary keyboard navigation. When a resolution hides the focused row, focus moves to the next entry, previous entry or archive checkbox. “Show more” moves focus to the first added entry. Changes in the result count are announced through a status region. A saved note and its resolution button refer to the entry’s title, source, attempt and date.

## Decisions behind the evidence

`casebook(book, resolved)` uses the existing skill record. It keeps every actual incorrect or partially correct answer, including coached work, guesses and revisions. An empty answer, “unsure”, an invalid unit, a requested hint or an opened solution cannot by itself create a mistake. Repeated imports of an answer ID contribute one row. The original question snapshot supplies the wording, units and option labels.

| Notebook finding | Evidence required |
| --- | --- |
| Needs a check | No later eligible direct success. A correct revision or a later success on a neighboring decision can explain what has improved. |
| Checked independently | A later, fresh first response to a different question covering the same step, correct without hints, a revealed answer or a marked guess. The response must demand at least the relevant work. |
| Miss after a success | An eligible success followed by a fresh, unguessed first miss on the same step. Both examples remain available. A different error on a question covering several steps leaves the earlier evidence intact. |
| Conflicting results | A later batch has both a direct success and a miss on that step at the same recorded instant. Within a single hand-in the order of question IDs cannot establish recovery. |
| Later than this clock | A saved answer lies ahead of the current clock. The original and any saved revisions remain legible. It stays outside the queue, statistics and scheduling evidence until its date arrives. |

A repeated clue requires independent first misses on different task families and a matching decision in the same skill. Each miss must agree with an authored error and the recorded feedback on its own saved problem. Guesses, hints, revisions and familiar questions cannot create the pair. The notebook can show both members of the pair. On a practice sheet the coach checks only attempts strictly earlier than the saved response. A second fresh miss on a different task can prompt a prerequisite check in the same session. Sealed assessments withhold coaching through hand-in.

Some authentic comparisons use different labels. For example, a learner might infer a continuing forward force from the motion of a cart, then add that force to a diagram after the push stops. Both responses point to the same step. Conversely, leaving a pump out of an energy balance and using a wrong speed coefficient share a historical label but call for different work. The reviewed links in `src/recovery/decisions.ts` name the skill, setup and error. Where one task uses a label twice, the chosen response must identify the decision. The grader can distinguish heat from work even if both were formerly recorded under one label for process quantities.

A matching label alone is insufficient. A multiple-choice success cannot establish that a learner can draw a free-body diagram or perform a calculation. A numerical sign or scale slip recognized by the general grader can be rechecked on another set of values in the same setup if that specific rule applies. The original answer is never regraded. With no authored clue, a new version must still use the same task, setup and response type. An unfamiliar historical tag remains unclassified.

`recoverySummary(book)` counts fresh first misses. One later answer can check two previous entries. These counts describe entries and can overlap. They do not estimate learning gains. A skill can be due even when an individual step has been checked. The existing scheduler owns independence and retention, including its separate session, unfamiliar application and seven-day requirements. A learner can complete a direct recheck today and still have a later skill review.

## Selecting the next problem

`shortlist` prioritizes later setbacks, conflicting results, repeated clues, confident misses and due skills ahead of ordinary unfinished work. It prefers unresolved entries when the archive is included. Within a priority group it takes the newest response. A checked entry remains available for further practice.

`recheckPlan` compares both forms of ordinary practice and transfer. It never assigns placement, chapter tests or cumulative exam questions. It favors fresh direct questions first, then related work. Within a comparable choice it favors an unfamiliar setup. A learner ready for another application can receive a transfer case. Each of the 192 reserved tasks has a written connection to ordinary practice. Another 48 comparisons link two specific practice setups in either direction, one pair per skill. These connections explain the instructional choice and carry no scoring weight.

A reshuffle of familiar choices cannot turn an exposed question into a fresh one. Changing a square label from 50 mm to 80 mm still permits exactly the same explanation of an area conversion error. The selector checks exposure to answers, hints and solutions across both forms, including records ahead of the device clock. If the pool has no fresh answer left, the preview identifies the earlier exposure and explains why a repeat supplies practice alone.

Ordinary practice, review, repair and transfer share the comparison in `src/core/exposure.ts`. It stays inside one task, setup, application status and response type. It compares the selected labels, ordered sequence, assigned pairs or required quantities. For a numerical response it keeps all accepted roots and removes floating-point noise at 12 significant digits. Two calculations can both fit one grading tolerance and still give different answers. Different design constraints can also admit an overlapping range of valid dimensions. Neither overlap alone proves answer reuse.

The same comparison runs again when credit is calculated, even for old records without a prior-exposure flag. A hint on a particular answer at the instant of grading precludes independent credit. A later hint leaves a previously earned first answer in place. A prior exposure known at hand-in remains recorded if the device clock moves backward. No response key enters a saved record, queue address or link.

The preview passes only a plan and descriptive labels to the page. It writes no attempts, mastery, dates or drafts. Starting a set explicitly uses the shared sheet factory and the existing `repair` activity. An unfinished check on the same entries offers resume. A shared starting form applies to the set. The planner uses the same issuance counts as the factory and verifies the resulting question in the tests.

An ordinary repair request can carry a temporary `recheck` preference with a seed from 0 through 19 and form A or B. This can recover a fresh calculation behind the usual setup preference. It can also select work absent from both opening forms. A learner who missed the pressure curve can try a sealed calibration bellows on the first visit to practice. The 165 [additional practice setups](bank.md) each have their own name and comparison with the original task.

The sheet factory regenerates the question from the bank. It checks the latest history before honoring the preference. It rejects an exposed question, a repeated family inside the set, a setup where a hint or solution appeared, and a familiar setup with a reusable answer. Shuffling option IDs cannot defeat the answer comparison. Malformed and stale preferences fall back to ordinary selection. Reserved families cannot be assigned through a repair request, and other activities ignore the preference. Only the issued question enters the saved sheet.

## Application boundary

The named export `Mistakes` lives in `src/recovery/Mistakes.tsx` and is mounted through the existing progress route. Pure selection, filtering and evidence functions are available from `src/recovery/index.ts`. Personal annotations continue to use `mistake-note:` and `resolved:` with the saved attempt ID. No new persisted record type is needed.

The default return address is `/mistakes`. Filtered returns add only validated `chapter`, `step`, `view` and `resolved` parameters. The sheet’s internal origin identifies the sorted set of attempt IDs for resumption. It is separate from the learner’s return address. No submitted text or answer key goes into that address.

## Verification

Run `node --import tsx --test tests/recovery/*.test.ts` with Node 24. The suite uses synthetic responses from the actual bank, a controllable clock, server-rendered React markup and a process-local vault. It exercises archive versions 1 and 2, a saved three-question sheet, immutable first answers, revisions, a hint, an explicit guess, a later setback, clock rollback and tied hand-ins.

The two journeys in `tests/browser/notebook.spec.ts` passed in Chromium, Firefox and WebKit. They cover keyboard activation, focus after a resolution, saving and resuming a response, return to filtered results, acceptance of the second valid wrench angle and a correctly guessed answer in a two-skill set. A browser run exposed a timing issue. Saving a sheet immediately replaced its button with a resume link and interrupted navigation. Navigation now checks the route and active account even when the initiating button has been replaced. A physical assistive technology user study is separate.

The seed sweep covers all 48 skills, ten families per skill, both forms and 20 seeds. It checks 341 authored signals, 414 ordinary task names and 96 transfer titles. The exhaustion test enumerates 1,642 distinct ordinary and transfer questions. It fills each skill’s pool with opened solutions and then verifies that leaving just one question unseen makes that question eligible.

A [focused comparison](../tests/recovery/new-decisions.test.ts) separates five mistakes that a related exam cannot test. In the mixer, for instance, energy lost by a motor outside the tank is distinct from energy exchanged between a sensor and its cell inside the tank. A later success on battery placement leaves the motor loss unresolved. Each of the ten original form and mistake combinations has a fresh practice counterpart that can check the missing step.

A separate sweep checks 2,462 combinations of setup, answer format, error label and position in the list of plausible errors. All 2,462 receive a direct check. For each tagged direct comparison it submits the corresponding incorrect response on the new question and verifies that the grader actually returns the expected signal. Untagged matches must retain the setup and answer format.

For the first listed error on seed zero in each family and form, all 960 synthetic entries received a fresh question. All 960 directly checked the step under the criteria above. Of those, 619 changed setup. These are bank coverage checks. No student performance data was collected.

The temporary preference supplies 456 of the 960 direct questions. The sample considers one fresh miss at a time. A learner who has seen more answers can exhaust the direct choices. In that case the notebook may offer a related problem and keep the original step open. Coverage concerns the specific wrong answers written into each question. It says nothing about how often learners make an error. An unexpected numerical value or an unrecognized combination of choices may leave the cause uncertain.

The latest follow-ups check 67 opening misses and 286 positions on protected tasks. They ask for independent decisions using separate practice content. The response map in `src/recovery/reviewed.ts` distinguishes one of several errors even when prior records used the same signal. For example, reading absolute pressure from temperature alone requires a different correction from using one probe to represent a nonuniform gas. Labels belonging only to the practice question stay local.

`tests/recovery/reviews.test.ts` checks 6,000 practice questions issued after assessment errors. It verifies 12,000 response pairs and rules out every other distractor on the paired problems as evidence of the same error. It also issues 708 follow-ups after a miss on the new practice problems themselves. The tests include prior archive versions, revealed responses, clock rollback and independence across families.

`tests/recovery/coverage.test.ts` starts from each of 1,031 distinct protected scenarios. For every one of the 2,590 programmed misses, it issues a new practice problem, repeats the same error, checks the notebook and issues another question. An independent correct answer on that second recheck must appear against the original mistake. All 5,180 deliveries come from practice or transfer. The test also finds a fresh counterpart for each of 4,380 programmed misses on the 1,642 distinct practice and transfer scenarios.

`tests/recovery/assessment-continuity.test.ts` exercises 228 historical error paths on the 80 original conditions in the revised placement and cumulative families. It also checks 166 additional misses against the same target decisions and coach routes. Five shifted starts deliver 380 new records after the earlier readings have been revealed. Seeing one setup does not rule out another measurement, and answering it cannot supply a second family. Both archive schemas restore the old negative-clearance draft and hand-in alongside the new positive-clearance question at the same seed.

`tests/recovery/rotation.test.ts` puts a hint or an opened solution on each earlier setup of the same family. It checks all 117 new setups from 60 different starting seeds on both forms, for 14,040 searches. In 702 assembled sheets a successful answer on an unseen setup can count once, with the family still short of independent evidence. Another 234 checks change the exposure history between preview and issue. After both direct answers have been opened, 117 checks confirm that solving a related problem leaves the original step open.

The new conditions preserve the setup key. For instance, a crest record showing a threefold decrease per cycle cannot be corrected with the old answer for a twofold decrease. A learner who counted crests instead of intervals gets a different clue than one who used a whole-record ratio. Similar distinctions separate a plot angle from a pixel height, gas conduction from convection and a heat-rate loss from a reversal of direction. A shorter matching exercise cannot close a miss from a longer one.

`tests/recovery/conditions.test.ts` checks 331 simulated misses on these new problems and 559 comparisons in both directions between new and earlier conditions. Of those comparisons, 523 have a specific graded error to check. The remaining ones require the same setup and response format. Both archive schemas retain the supplied problem and the grade of an earlier answer even if the seed now selects a different condition.

The regression suite keeps a separate sample of 49 families from the earlier answer-reuse audit. Each runs with three histories and five routes to a later answer. Another test reproduces 21 formerly overbroad matches and checks that an unrelated success leaves each entry open. The reviewed links run through 6,094 form and seed pairs. These still cover 109 distinct scenario and error pairs, or 344 when the forms are distinguished. For the added distractors, 10,187 comparisons and 374 actual notebook selections check that the new response is both reachable and specific. The saved-sheet tests render repeat advice, practice notices and the three sealed assessment modes.

The first four branches cover 23 previously unmatched chapter error positions. The suite verifies 370 deliveries for chapter misses, 5,200 reachable response pairs and 720 cases where the direction of a selection question rules out the intended error. It issues a further 160 checks for mistakes made in the new practice questions themselves. All 13 new positions have another fresh calculation, construction or comparison. The archive checks load both saved formats, including a seed which now selects a different response type.

A further nine practice setups address 36 previously unmatched chapter error positions. The revised convection question adds six more. Across both forms and all seeds the tests issue 840 rechecks from these chapter errors. They verify 12,480 specific error pairings and issue 288 further questions for errors in the new practice problems. An error in the volume rate of an oil flow is distinct from an error in the mass rate, even when both involve minutes and seconds. Similarly, low flow and excessive head at a pump can both violate specifications while requiring opposite adjustments.

The controller procedure in 02-04 had no fresh equivalent with a different answer. Two additional procedures change when a time conversion is possible. A four-step miss can lead to five steps. A five-step miss requires another five-step procedure to count as checked.

The next 35 pairs add 70 new numerical and diagram problems. Together they let a learner revisit all 70 opening calculations and constructions that still lacked an equivalent in practice. A narrower rule separates reading the direction of a single velocity from using two signed velocities to find a closing speed. Other distinctions cover force versus momentum, inertia versus damping, and one-sided versus two-sided dimensional allowances. These links use the error response stored on the original question. A missing or ambiguous duplicate rule cannot supply the evidence.

`tests/recovery/constructions.test.ts` issues 3,320 requests after mistakes in the associated reserved problems. The new exercises supply 2,880 of the resulting practice questions. Existing suitable work can supply the rest. It verifies 52,160 response pairings and another 1,384 deliveries after mistakes in the new questions themselves. All 88 new error positions have a fresh counterpart. The tests keep a previously opened solution or hint out of a targeted preference and leave assisted successes out of the independent record.

## Returning to earlier work

The [revision exercise](../tests/recovery/workshop-revision.test.ts) loads 290 archived attempts and confirms 103 successful repairs of earlier mistakes. It rejects 1,454 comparisons between incompatible editions. An older beam question stays familiar even if its distractors have changed. A second calibration with the same required cooling coefficient can also be familiar. Changing the label on the panel cannot establish independent success.
