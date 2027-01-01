# Follow-up questions

A learner who missed the wrench moment might have used the whole cable force, measured the wrong perpendicular distance, overlooked the sign of the turn or mixed millimeters with meters. The next question changes one thing on the wrench. For the projection question, the cable rotates until its line runs through the socket. The learner chooses what happens to the turning effect, checks the reasoning and can inspect the simulated transverse force at 30°.

The learner’s choice in this comparison has no point value. A later independent problem can supply evidence under the normal course rules. Repeating a comparison cannot resolve a recorded mistake, satisfy a prerequisite, advance review or award mastery.

## Selection

The 12 chapter manuscripts under `src/course/coach/chapters` contain 384 short comparisons across 48 skills. Each manuscript loads separately. The public selector is `await probeFor(attempt)` from `src/course/coach`. The view is `<RepairProbe attempt={attempt} />` in `src/views/Coach.tsx`.

1. Only incorrect or partially correct submitted attempts qualify. An invalid value needs entry feedback. An unanswered item supplies no evidence. Session views withhold the comparison during a sealed assessment.
2. A grade pattern usually chooses a comparison within the skill. A few signals have a more precise meaning on a particular setup. For instance, an offset in a tensile tester calls for the slope between two readings, while an offset in the tie experiment can represent slack. It is a possible explanation to check. The learner sees no assigned misconception or pattern label.
3. Untagged, ambiguous and unfamiliar signals use the topic of the current setup when the manuscript distinguishes it. Otherwise the family supplies a broader comparison. A legacy item without a family uses the first general comparison for its skill. Neither route guesses at an omitted answer or a learner’s motives.
4. The selector reads only the skill, optional family slot and setup, status, correctness flag and optional pattern. It needs no raw response, question text, figure, seed, form, numeric key, solution or worked hint.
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

## Different setups

The selector consults `src/course/coach/setups.ts` only for explicit setup identifiers. Older attempts without a setup retain their original family comparison. Scope a particular grade signal only if that signal leads to a misleading question in this case. The audit checks the setup exists, every route has its own question and each scoped signal is actually available on the specified problem.

In the [air table comparison](../tests/coach/measurements.test.ts), the two perpendicular forces determine a resultant. The opposite jet changes the actuator force again. Separate checks give students a way to test whether a motor loss crosses the vessel wall and how much of a heat load reaches the second surface. Each question has its own input values.

The current edition has 269 setup-specific routes. In 150 of these the meaning of at least one recorded signal depends on the setup. For instance, a learner who picks a zero intercept in the two-reading stiffness problem needs to examine a difference in force and extension. Assuming a zero gap between two ties is a different physical question.

| Question | First setup | Alternate setup |
| --- | --- | --- |
| 03-03 practice | Compare individual work with the net work | Use signed power and duration |
| 04-02 fault diagnosis | Check support forces at midspan | Detect a swapped pair of reactions with a moment balance |
| 06-02 mixed | Locate a combined centroid | Account for two identical holes across the axis |
| 11-03 application | Compare emitted and net heat | Compare two enclosures at the same temperature difference |
| 04-01 transfer | Recover a force from a moment | Account for opposite moment arms |
| 05-03 application | Check a section area | Read a load–extension slope |
| 06-03 exit | Choose the bending axis | Check a seating constraint |
| 08-01 application | Allow for mesh efficiency | Check a speed floor and torque floor together |
| 09-01 exit | Recover a state variable | Decide whether a wire crosses the system boundary |
| 10-04 application | Account for static lift | Find the pump and circuit intersection |
| 12-02 exit | Check extreme values | Combine standard uncertainties |
| 12-04 exit | Check extreme values | Compare a residual with combined uncertainty |

The two-instrument example follows [NIST’s treatment of uncorrelated uncertainty components](https://physics.nist.gov/cuu/Uncertainty/combination.html). The fixture experiment retains a hard error bound. Adding variances for the independent instruments supplies no worst-case guarantee.

## Counting what the pickup sees

A driver with 20 teeth turns at 600 rpm. A sensor reads each tooth of the 50-tooth wheel. The output shaft makes four turns per second. That reading alone is insufficient for the pickup. Each turn brings 50 teeth past it, so the pickup counts 200 pulses per second. The lab retains the negative sign of the driven speed for direction, while the count uses its magnitude. The regression check counts contacts independently at the two pitch circles.

Other changed setups ask for a different physical check. One uses two temperature instruments with bounded errors. An electrical question on the same vessel asks whether the power supply lies inside its boundary. Both can produce a response tagged with the boundary, but only the first warrants comparing two temperature intervals.

## Verification

Across 11,520 generated questions, the current suite submits 64,296 synthetic misses, including 1,670 partial responses. It encounters 866 distinct skill and signal pairs. Eighteen families also produce misses with no specific signal. These counts describe grader and comparison coverage. They contain no learner records.

Run `node --import tsx --test tests/coach/*.test.ts` and `node_modules/.bin/tsc --noEmit` from the repository root. The coach checks sample 480 question families across both forms and 12 seeds each. They exercise authored errors, sign reversals, powers of ten, untagged and partial outcomes, fallback topics, stored replies and all simulated readings. They compare every displayed unit and numerical reference, check the control increments and confirm the trials leave the lab defaults untouched. A restricted-input test rejects any attempt by the selector to read hidden question material. Markup checks cover all disclosure states and choices.

For an end-to-end check, open the 04-01 quiz in a fresh guest session. Move to the signed wrench moment and enter 30 N·m for the 100 N pull on a 0.30 m handle at 30°. Verify that only the new comparison appears. Choose the uncertainty option, reload before checking, then press Enter on the comparison button. Expand the simulated reading and confirm 35 N across the handle for the separate 70 N example. Select **Save this reading and open the lab**. Change the pull and restore the recorded reading. Check that **Return to the question** leads back to the same sheet and that free play still uses its own settings. Open `/repair/04-01`, reset the comparison and make a second choice. Confirm that the mistake notebook resumes that choice and the original graded attempt is unchanged. Start a sealed chapter test and check that no comparison appears before submission.

## Returning to an earlier question

When a more specific comparison becomes available, the learner’s old choice stays attached to the original question. The new comparison starts unanswered. The notebook can show both without treating the second guided question as new evidence. The [history test](../tests/browser/coachHistory.spec.ts) covers restoring earlier records and returning after the update.

## When the same label describes two mistakes

A student inspecting a valve switch might have used the pressure fit from the wrong side, or dropped the time offset when the local clock reset. Check the active side and clock origin before evaluating a derivative. The [revision checks](../tests/coach/workshop-revision.test.ts) cover thirteen additional comparisons. A revised task can select a comparison by its family, setup and edition. An earlier record keeps the comparison appropriate to the original measurements.
