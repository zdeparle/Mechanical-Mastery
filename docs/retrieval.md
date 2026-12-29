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

A repeated clue requires independent first misses on different task families, an identical authored error rule and a matching decision in the same skill. Guesses, hints, revisions and familiar questions cannot create the pair. The broad filter headings never establish a shared mistake. For example, a sign in a shear diagram differs from the sign of a bending moment. A pressure gauge’s reference differs from the initial volume of a cylinder. The Darcy and Fanning convention differs from the coefficient in a dynamic pressure calculation.

A matching label alone is insufficient. A multiple-choice success cannot establish that a learner can draw a free-body diagram or perform a calculation. A numerical sign or scale slip recognized by the general grader can be rechecked on another set of values in the same setup if that specific rule applies. The original answer is never regraded. With no authored clue, a new version must still use the same task, setup and response type. An unfamiliar historical tag remains unclassified.

`recoverySummary(book)` counts fresh first misses. One later answer can check two previous entries. These counts describe entries and can overlap. They do not estimate learning gains. A skill can be due even when an individual step has been checked. The existing scheduler owns independence and retention, including its separate session, unfamiliar application and seven-day requirements. A learner can complete a direct recheck today and still have a later skill review.

## Selecting the next problem

`shortlist` prioritizes later setbacks, conflicting results, repeated clues, confident misses and due skills ahead of ordinary unfinished work. It prefers unresolved entries when the archive is included. Within a priority group it takes the newest response. A checked entry remains available for further practice.

`recheckPlan` compares both forms of ordinary practice and transfer. It never assigns placement, chapter tests or cumulative exam questions. It favors fresh direct questions first, then related work. Within a comparable choice it favors an unfamiliar setup. A learner ready for another application can receive a transfer case. Each of the 192 reserved tasks has a written connection to ordinary practice. Another 48 comparisons link two specific practice setups in either direction, one pair per skill. These connections explain the instructional choice and carry no scoring weight.

A reshuffle of familiar choices cannot turn an exposed question into a fresh one. A change of values can create a fresh question while retaining a familiar setup. The selector checks exposure to answers, hints and solutions across both forms, including records ahead of the device clock. If no unused case remains anywhere in that skill’s practice pool, the preview identifies the earlier exposure and explains why a repeat supplies practice alone.

The preview passes only a plan and descriptive labels to the page. It writes no attempts, mastery, dates or drafts. Starting a set explicitly uses the shared sheet factory and the existing `repair` activity. An unfinished check on the same entries offers resume. A shared starting form applies to the set. The planner uses the same issuance counts as the factory and verifies the resulting question in the tests.

When a different setup would test a different decision, an ordinary repair request can carry a temporary `recheck` preference with a seed from 0 through 19 and form A or B. The sheet factory regenerates the question from the bank. It checks the latest history before honoring the preference. It rejects an exposed question, a repeated family inside the set, a setup where a hint or solution appeared, and a familiar setup with a reusable answer. Shuffling option IDs cannot defeat the answer comparison. Malformed and stale preferences fall back to ordinary selection. Reserved families cannot be assigned through a repair request, and other activities ignore the preference. Only the issued question enters the saved sheet.

## Application boundary

The named export `Mistakes` lives in `src/recovery/Mistakes.tsx` and is mounted through the existing progress route. Pure selection, filtering and evidence functions are available from `src/recovery/index.ts`. Personal annotations continue to use `mistake-note:` and `resolved:` with the saved attempt ID. No new persisted record type is needed.

The default return address is `/mistakes`. Filtered returns add only validated `chapter`, `step`, `view` and `resolved` parameters. The sheet’s internal origin identifies the sorted set of attempt IDs for resumption. It is separate from the learner’s return address. No submitted text or answer key goes into that address.

## Verification

Run `node --import tsx --test tests/recovery/*.test.ts` with Node 24. The suite uses synthetic responses from the actual bank, a controllable clock, server-rendered React markup and a process-local vault. It exercises archive versions 1 and 2, a saved three-question sheet, immutable first answers, revisions, a hint, an explicit guess, a later setback, clock rollback and tied hand-ins.

The two journeys in `tests/browser/notebook.spec.ts` passed in Chromium, Firefox and WebKit. They cover keyboard activation, focus after a resolution, saving and resuming a response, return to filtered results, acceptance of the second valid wrench angle and a correctly guessed answer in a two-skill set. A browser run exposed a timing issue. Saving a sheet immediately replaced its button with a resume link and interrupted navigation. Navigation now checks the route and active account even when the initiating button has been replaced. A physical assistive technology user study is separate.

The seed sweep covers all 48 skills, ten families per skill, both forms and 20 seeds. It checks 309 authored signals, 240 ordinary task names and 96 transfer titles. The exhaustion test enumerates 1,154 distinct ordinary and transfer questions. It fills each skill’s pool with opened solutions and then verifies that leaving just one question unseen makes that question eligible.

A separate sweep checks 1,936 combinations of setup, answer format, error label and position in the list of plausible errors. It produces 1,246 direct checks. For each tagged direct comparison it submits the corresponding incorrect response on the new question and verifies that the grader actually returns the expected signal. Untagged matches must retain the setup and answer format.

For the first listed error on seed zero in each family and form, all 960 synthetic entries received a fresh question. Of those, 722 changed setup and 692 directly checked the step under the criteria above. Setup changes and direct checks can overlap. These are bank coverage checks. No student performance data was collected.

A complete search finds a direct candidate for 741 entries before the answer-reuse checks. The temporary preference supplies 54 of the 692 usable direct checks. For instance, another camera calibration requires a new distance. In the remaining 49 cases the learner could reuse the answer from the earlier setup. Changing the dimensions of a square label can leave the correct explanation of its conversion error unchanged. The notebook instead chooses a different question and labels the comparison as related work. The other 219 examples have no fresh direct counterpart in the eligible pool under the current rules.
