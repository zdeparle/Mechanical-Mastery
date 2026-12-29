# Follow-up questions

A learner who missed the wrench moment might have used the whole cable force, measured the wrong perpendicular distance, overlooked the sign of the turn or mixed millimeters with meters. The next question changes one thing on the wrench. For the projection question, the cable rotates until its line runs through the socket. The learner chooses what happens to the turning effect, checks the reasoning and can inspect the simulated transverse force at 30°.

The learner’s choice in this comparison has no point value. A later independent problem can supply evidence under the normal course rules. Repeating a comparison cannot resolve a recorded mistake, satisfy a prerequisite, advance review or award mastery.

## Selection

The 12 chapter manuscripts under `src/course/coach/chapters` contain 258 short comparisons across 48 skills. Each manuscript loads separately. The public selector is `await probeFor(attempt)` from `src/course/coach`. The view is `<RepairProbe attempt={attempt} />` in `src/views/Coach.tsx`.

1. Only incorrect or partially correct submitted attempts qualify. An invalid value needs entry feedback. An unanswered item supplies no evidence. Session views withhold the comparison during a sealed assessment.
2. An available grade pattern chooses a relevant comparison within the skill. It is a possible explanation to check. The learner sees no assigned misconception or pattern label.
3. Untagged, ambiguous and unfamiliar signals use the broad topic chosen for the item family. A legacy item without a family uses the first general comparison for its skill. Neither route guesses at an omitted answer or a learner’s motives.
4. The selector reads only the skill, optional family slot, status, correctness flag and optional pattern. It needs no raw response, question text, figure, seed, form, numeric key, solution or worked hint.
5. Each suggested prerequisite is a direct edge in the published course graph and includes a reason that refers to the operation at hand. The first skill has no prerequisite. The repair page can offer a separate problem on that foundation.

The practice sheet changes its repair link to **Check the prerequisite** only when the skill has a prerequisite and an earlier first miss on a different task points to the same reviewed decision. This can happen in one study session. The opening skill offers a short repair instead. A guess, hint, retry, previously exposed answer or tied timestamp cannot prompt that change. Reopening an earlier answer does not import a later mistake into its advice. For example, leaving out pump shaft work and using the wrong coefficient in a speed term both involve the energy equation, but each needs a different check. The [mistake notebook](retrieval.md) describes how the saved grading rules establish a match. The follow-up selector itself still uses the restricted inputs above.

## Response and restart

Two concrete alternatives and an uncertainty option are available by keyboard. The order of the first two is stable within an attempt. Selecting an option leaves the explanation hidden. **Compare my reasoning** moves focus to the comparison and reveals the physical reasoning, a specific experiment and links to the corresponding lab and lesson explanation. **Try the comparison again** restores the empty choices and puts focus on the first option. Resuming another page does not move focus automatically.

The shared vault keeps one entry at `coach:<skill>:<attempt.id>` with just the comparison ID, choice and checked flag. An empty choice cannot be checked. The choice codes are `a`, `b` and `?`. A saved ID that no longer matches the selected question starts a fresh comparison. The response is not added to the assessment history or to the experiment’s saved settings.

**Check a simulated reading** runs the course solver with an explicit set of inputs and a normalized replay position. The expanded text includes the metric, units, every control, sign convention, assumptions and any applicable warning. Where the apparatus cannot represent the full question, the next step identifies a narrower comparison the learner can run. The solver result describes a simulation. No physical experiment or measured gain in learning is claimed.

## Maintaining a comparison

- Use `ask` for one or more possible error signals. The first pattern names the saved comparison. Append aliases after that stable identifier. Use `compare` for a family-specific comparison that carries no error pattern.
- Set all ten broad topics in the order defined by `slots` in `src/bank/types.ts`. The order is diagnostic, concept, apply, debug, exit, transfer, test1, test2, mixed and exam. The authoring helper rejects unknown names and incomplete lists.
- State enough geometry, boundary conditions, references and signs to decide between the two choices. Use a fresh situation, avoid restating a reserved item and explain the difference between plausible operations.
- Name an actual control or reading in the next step. Supply a `trial` with inputs in display units, metric key, an independently calculated reference, unit and optional position from zero to one. Missing controls use the rig defaults. The reference is used in tests. The displayed reading always comes from the running model.
- Use `via` for the usual foundation and override it where a different prerequisite supports a specific operation.

## Verification

Across 11,520 generated questions, the current suite submits 64,664 synthetic misses, including 1,596 partial responses. It encounters 828 distinct skill and signal pairs. Eighteen families also produce misses with no specific signal. These counts describe grader and comparison coverage. They contain no learner records.

Run `node --import tsx --test tests/coach/*.test.ts` and `node_modules/.bin/tsc --noEmit` from the repository root. The coach checks sample 480 question families across both forms and 12 seeds each. They exercise authored errors, sign reversals, powers of ten, untagged and partial outcomes, fallback topics, stored replies and all simulated readings. They compare every displayed unit and numerical reference, check the control increments and confirm the trials leave the lab defaults untouched. A restricted-input test rejects any attempt by the selector to read hidden question material. Markup checks cover all disclosure states and choices.

For an end-to-end check, open the 04-01 quiz in a fresh guest session. Move to the signed wrench moment and enter 30 N·m for the 100 N pull on a 0.30 m handle at 30°. Verify that only the new comparison appears. Choose the uncertainty option, reload before checking, then press Enter on the comparison button. Expand the simulated reading and confirm 35 N across the handle for the separate 70 N example. Select **Save this reading and open the lab**. Change the pull and restore the recorded reading. Check that **Return to the question** leads back to the same sheet and that free play still uses its own settings. Open `/repair/04-01`, reset the comparison and make a second choice. Confirm that the mistake notebook resumes that choice and the original graded attempt is unchanged. Start a sealed chapter test and check that no comparison appears before submission.
