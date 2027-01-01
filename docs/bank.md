# Assessment workshop

The public API lives in `src/bank/index.ts`. Call `await getItem('04-01','apply',0,'A')` to reproduce the wrench example. Store the full serializable question at issue time to preserve an old test during a content update. Family IDs do not change with form or seed. The course DAG supplies prerequisites.

Practice uses `concept`, `apply`, `debug` and a separate `exit`. The adaptive probe is `diagnostic`. Reserve `transfer` for a later unfamiliar application. `mixed` draws a different task. Each eight-item chapter test uses `test1` and `test2` across all four chapter skills with form A or B. Each cumulative test uses `exam`, skills 01 and 03 on form A and 02 and 04 on form B. Never count a changed seed or form as a new family.

## Drawing an answer

A force question starts with just the body. Choose forces to add arrows. The numbers correspond to the choices in the list. Arrowheads give the direction. The lengths carry no information about magnitude. On a beam, each force also appears at its point of application. You can draw two incompatible answers at once to think through a contact, then remove one before checking.

In a graph question, enter a reading at a station to place the point. A value expressed in another unit is converted to the axis unit before plotting. A blank or a value with the wrong dimension leaves a gap. For a piecewise linear plot, a segment requires two adjacent entries. Separate pressure readings remain separate points. A plotted sample means the instrument could read it. The question has yet to judge whether it fits the problem.

The [renderer](../src/ui/answerFigures.tsx) uses the prompt, labels, units and the learner’s response. The [drawing tests](../tests/bank/answer-figures.test.ts) check the separation from grading. Keep the list of directions and the table of readings available to a reader using a keyboard or a screen reader.

## Planning a practice set

`src/bank/blueprint.ts` lets the planner inspect the available work without opening the chapters. For each skill, `practiceOptions` returns the five ordinary families, their purposes, their difficulty levels and the estimated seconds needed for a first response. The index has no answer keys. `practiceProfile` rejects placement, transfer and test slots.

Purpose describes what the learner has to do. A calculation may ask for a numerical entry or a choice between competing numerical predictions. Level describes the decisions involved.

| Level | Judgment behind the estimate | Example |
| --- | --- | --- |
| Quick | Recognize a relationship or apply a single direct balance. | A smooth floor roller and a pin hold a bar. Find the signed horizontal reaction at the pin. |
| Standard | Choose the relevant measurement, direction or reference and use it. | Use a wrench drawing to find a signed moment. |
| Stretch | Connect two decisions, compare limiting cases or identify a missing condition. | Decide whether three spring reactions can be recovered from a centered load. The answer depends on the stated stiffness and rigidity assumptions. |

Reviewing the actual reasoning changed three practice assignments. Resolving a signed vector in an arbitrary quadrant receives more weight than subtracting two coordinate pairs. In the supports lesson the three-spring question is the stretch task, even though it appears in the conceptual slot. In vibration the learner must connect compliance, the forcing condition and the response amplitude. That calculation takes the stretch slot.

Each skill has one quick, three standard and one stretch task. The estimates allow for reading, calculation and entry. A sketch that passes through joint separation has a larger allowance than reading the preload at one instant. A family with two ways to ask the question uses a single planning estimate that allows for the more involved setup. Revision, coaching and solution reading take additional time. These estimates reflect an editorial review of the steps in each item. We have no measured learner times or success rates.

On each of the 48 topics, the three standard tasks together take an estimated 195–270 seconds. A quick task, the shortest standard task and a stretch task also total 195–270 seconds. All five families together span 330–465 seconds. A long single-topic session can therefore run out of distinct families before it runs out of time.

### Why pair these questions?

In one problem a cord pulls a cart along a track. In another a hand pulls on a wrench. An angle and a force appear in both. Choosing a projection requires deciding whether the load moves along the track or turns about a pivot. The opening question asks which direction matters. After submission, the two worked solutions let the learner check why the work and the moment use different projections. An incorrect projection gets its own explanation on both tasks when the two projections differ.

`contrastFor` indexes 122 pairs of tasks linking 85 pairs of skills. A pair can run in either direction. The returned `slot` belongs to the current skill, and `otherSlot` belongs to the partner named by `skill`. The question in `reason` refers to those particular tasks. Two skills can support several comparisons. Counting peaks on a time record and identifying a free or forced vibration test ask different questions about the same pair of skills.

Of the 122 pairs, 54 cross chapters and 92 use the same level on both sides. Every skill has at least two possible partners. Each of the 47 skills with prerequisites has a comparison between its mixed task and a direct prerequisite. This gives the planner an unused family after the four-question lesson quiz. The opening skill can pair with a later one once that material is available. Each pair fits the five-minute setting, with 90–270 seconds of estimated work. A requested topic, level or earlier exposure can restrict the available pairs.

## Chapter tests

Each pair on a chapter test shares a skill. The first problem asks for a direct application. The second asks the learner to choose a model, recover an input or combine conditions. A family has the same response format on A and B. A table or plot replaces prose on the other form. The answer also changes. For example, the two instrument problems require opposite decisions about the load applied to a weighing tray. The strap is attached to a separate frame, so its anchor cannot cancel the additional force at the balance.

`chapterSeconds` in `src/bank/blueprint.ts` estimates the time for a first response to each task. Selecting a gear that meets torque and speed requirements allows 120 seconds. Reading a yield plateau allows 75. The four constrained designs each allow 150 seconds to try a setting and check its limit. The eight questions in a chapter total 12 minutes to 15 minutes 15 seconds on either form. A 20-minute clock leaves at least 4 minutes 45 seconds for review under those estimates. The estimates impose no deadline and do not change a running test.

## Cumulative blueprint

The forms cover complementary skills. Both ask for the same mix of decisions within each purpose. The table applies to each 24-question form.

| Purpose | Quick | Standard | Stretch | Estimated minutes |
| --- | ---: | ---: | ---: | ---: |
| Concept | 2 | 3 | 1 | 7.5 |
| Model selection | 1 | 3 | 2 | 9 |
| Interpretation | 1 | 3 | 2 | 9.5 |
| Calculation | 0 | 4 | 2 | 12 |
| **Total** | **4** | **13** | **7** | **38** |

For instance, form A asks the learner to reconcile a change in rail geometry with a simultaneous load change, then select a pair of stress and deflection predictions. On B, a tipping calculation requires a moment balance and a check that friction permits the assumed state. Each receives 150 seconds. Reading a stationary interval on a trace and identifying the residual length from a load cycle each receive 60 seconds.

The earlier chapter-by-chapter order put all seven stretch problems in the second half of A. The current order visits every chapter once in each half and gives each purpose three places in that half. Each form begins with two quick, seven standard and three stretch problems, then finishes with two quick, six standard and four stretch problems. First-response estimates come to 18 minutes 45 seconds and 19 minutes 15 seconds. The default timed test allows 60 minutes, including review.

The ways of answering still vary. A includes five typed numbers and a choice between paired numerical results. B asks for six typed numbers. A includes three plots and three or four tables, depending on the axial-stiffness setup. B has one plot and four tables. The tables on A include three interpretation tasks and, in one setup, a record of link counts and applied loads. The report counts the records actually shown. The two forms sample different skills, so a difference between their total scores cannot isolate a change in the learner’s ability.

### What counts as a comparable task?

`comparable(a,b)` requires the same family, skill, purpose, level and response format, including the number of visible choices, fields, curve stations or controls. A design also needs the same simulator. A paired chapter task may move from prose to a data table while retaining the same decisions. Among the first alternate deliveries, 17 practice families and four transfer families change their response format or size. For example, a debugging task can replace an explanation choice with a typed correction. Those encounters still support review. They are excluded from a matched comparison.

The caller checks exposure, timing, hints, reveals and first attempts separately. Repeating an identical question meets the structural comparison rule while providing no new independent evidence. A new setup in the same family can support a fresh application without supplying another family. The levels express expected reasoning demands. Establishing statistical equivalence would require learner data.

## When a shortcut gives the right answer

On the air bearing, an unpowered test tells the learner how much disturbance persists when the drives start. The target acceleration sets the magnitude of the net force. The east drive fixes one component. The north thruster must supply the other and overcome that disturbance. Both forms distinguish all three magnitudes. Each intermediate result earns feedback that identifies the quantity it represents.

Nine revised practice situations use measured data and dimensioned drawings. The [drawing code](../src/ui/practicePlate.tsx) reads the stored table, including the sign of the change and the units. A malformed or incomplete table never substitutes a different machine. Both variants can be reopened and enlarged by keyboard. The [history tests](../tests/bank/practice-independence.test.ts) keep the original attempt, marking and explanation separate from its replacement. They also check that the forward wrench drawing does not label either accepted angle in the following inverse problem.

For an envelope measured on two instruments, check the time for one field interval against twice the bench interval. If those times coincide, a marker cannot say which shortcut produced that entry. For a tank, check the direction in the feedback as well as the sign of the result. A rising level means average outflow is less than inflow.

## Exposure and setup identity

The scheduler can ask three different questions about an encounter.

- `item.id` identifies the authored family. Correct answers on two variants of one family still count as one family when establishing independence.
- `setupId(item)` identifies the application or representation within that family. `setupIds(skill,slot)` lists the complete set without loading the chapter. `setupLabel(item)` gives a short label for display.
- `scenarioId(item)` identifies the delivered prompt and givens. Changing the numbers can create a new scenario with the same setup. Shuffling responses cannot create either.

For example, the first 06-03 transfer asks how far apart the supports of an engraver can sit before the lens loses focus. Changing its initial deflection or span keeps the same setup. The second asks for a new inspection bridge depth when both load and span change. This changes what the learner must choose. There are two setup keys and one family ID.

The `setup` field is independent of content version. For older stored questions, the lookup recognizes the v1 and v2 application branches and uses the figure type to identify an alternate chapter-test representation. The revised rail drawing uses v2 on both forms, so the version by itself cannot distinguish those forms. A regression test compares the scheduler index with every chapter and checks 19,200 deliveries both with and without the setup field. The current index has 930 setup keys, including two named applications for every delayed-transfer family. Version 3 identifies the workshop setup only on the ordinary tasks that have one.

## Scoring notes

- `grade` distinguishes a missing or physically invalid entry from a scored attempt. The grader accepts a signed decimal, optional exponent and optional compatible unit. Bare numbers take the requested unit. It never evaluates expressions. A 0.5% relative or 1e−8 absolute tolerance is the default, with per-item overrides. The displayed numerical key uses up to six significant figures. Grading uses the original calculation, and the tests submit each displayed key to check the rounding.
- Multiple selection earns the proportion of true choices found minus the proportion of distractors selected, floored at zero. Selecting everything gives zero. Ordered and matched responses receive credit by correct position. Vectors and sampled curves receive credit by correct coordinate. Designs use each declared constraint, with full credit for any feasible combination.
- `simulate` exposes readings before a design submission. It hides pass/fail information until grading. Scoring, explanations and hints must stay out of the exam display before submission. Answer checks run on the client for formative use.
- An error pattern names one possible interpretation. Corroborate it with a different family before recommending a targeted repair. Explanations and corrections always remain available after submission.

## Verification journal

The editorial and numerical checks below are agent reviews. External expert review and a learner study would supply additional evidence. All question text, diagrams and distractors are original. Item source links identify the applicable engineering reference. The numerical tests run with Node 24 and `node --import tsx --test tests/bank/*.test.ts`.

Three early collisions illustrate the review process. A shuttle’s resting coordinate coincided with zero in one form, making the “reset during dwell” answer correct. The initial position now avoids that overlap. A pin reaction question had vertical and horizontal components in a 2:1 ratio, so the vertical reaction produced the correct horizontal magnitude. The load pairs now separate those cases. The unit parser initially treated m·N and mN as the same symbol. It now accepts the first as a torque and the latter as millinewtons.

The placement, chapter and cumulative review covered 48 diagnostic families, 96 chapter families and 48 cumulative families. Sixty-three families received more specific physical conditions or shorter instructions. The camera diagnostic now keeps the time unit printed on each axis. The motor command defines the shape of the rise. The bowed column keeps its load line between the pins while the moment arms change. Two probe readings support a statement at the sample times only.

The moving-load chart shows why support positions matter. A rise of 90 N per meter at the right roller is consistent with both a 360 N load on a 4 m span and a 540 N load on a 6 m span. The first and last readings now explicitly place the load above the corresponding supports. That makes the span and load identifiable from the record. The tests balance moments at every station.

`assessmentNotes.ts` limits each wording change to a named family and the exact earlier note. `scenarioId` recognizes those pairs, three revised option labels and one caption so that an earlier solution still counts as exposure. A change in the physical givens must stay distinct. `tests/bank/assessment-notes.test.ts` checks those boundaries, verifies the paper totals and recomputes results from the printed data on both forms. A separate check against the preceding bank compared all 7,680 protected deliveries across two forms and 20 seeds. The answer keys, error tags and exposure identities were unchanged. The saved questions kept their original text and grading.

## Regression coverage

Run `node --import tsx --test tests/bank/*.test.ts` from the repository root. The integrity suite constructs 25 deterministic seeds in each of two forms across 480 families. Those 24,000 checks exercise the answer rules and variant construction. They do not represent 24,000 authored problems. The reference suite independently checks numerical answers in each of the 48 skills.

Form A at seed zero contains 239 single numbers, 25 vectors, 4 sampled curves, 164 single selections, 20 multiple selections, 13 matching sets, 5 orderings, 4 force diagrams and 6 constraint problems. Those 480 instances have 1,225 specified error responses. Single selection, multiple selection and force diagrams have individual feedback for every wrong choice. The tests check that each such choice gets a distinct correction. An unlisted numerical miss starts with a hint unless its magnitude, sign or scale supports more specific feedback.

A matching exercise can name a specific pair of rows for each plausible swap. On the roller problem, assigning both accelerations at rest points to a different step from assigning both at steady speed. Swapping the two single-component answers leaves both interpretations in doubt. The grader gives credit for the remaining correct pair and leaves the cause open. The [notebook checks](retrieval.md) also exercise targeted numerical errors, including a missing initial clamp load and a reversal of the positive direction for convection.

The generator selects data by taking the seed modulo each list length. The integrity test checks the least common multiple of coupled list lengths in both branches of every family. The longest period of an individual branch is 20. Two alternating branches can have different periods, such as 10 and 12 for 02-04 mixed. The consecutive seeds from 0 through 19 cover the full set of scenarios. Five additional seeds exercise replay and choice shuffling. The integrity test reports the number of scenarios after removing repeats and answer permutations. That count includes changes to values and wording within a family.

Across all 480 families, the current bank contains 2,673 scenarios. The 240 regular practice families account for 1,318 scenarios and the 48 diagnostic families for 157. The other groups have 324 delayed-transfer, 640 chapter-test and 234 cumulative scenarios. This is a finite pool. A repeated setting can still support practice after its evidence value is exhausted.

Every family changes both the prompt and the worked response between adjacent seeds on each form. The audit compares the displayed answers and tries the previous numerical key without units. It catches cases such as a 150 J energy answer followed by a 150 W power answer, where entering the old number alone would succeed. Revised chute data now yield 180 J in that case. An open design can still admit a common feasible setting under different loads.

The 48 delayed-transfer families contain 324 scenarios. Each offers two different engineering settings with at least six variations and four different worked responses across both settings. For example, the first impulse transfer concerns a trolley catching a falling sack. The next calls for the signed velocity of one cart after two carts separate, using a relative speed reading. The reference cases cover the second setting independently in all 48 skills. Replacing the setting still preserves one family for the evidence rules.

The retake review added 81 regular practice settings and 23 diagnostic settings to families that previously varied the prompt while keeping the same response. The original seed-zero A tasks remain available. In statics, one question leaves the spring stiffnesses unknown. A second supplies a rigid rail and identical linear springs at equal free heights, making the center reaction one third of the centered load. In heat transfer, two of four Biot cases now pass the specified uniformity screen. The tests independently recover all four ratios and require the correct decision on both sides of the threshold.

Thirteen additional practice setups give learners another way to attempt work previously confined to a chapter test. The helper `practiceRetake` inserts these at seeds congruent to 2 or 4 modulo 5. Both forms keep their original questions at seeds 0 and 1. The full cycle preserves the original scenarios and adds 28 more. The new response types are excluded from matched comparisons against their original tasks. A learner can still earn evidence on a new setup under the same family ID.

| Practice family | New setting | Independent check |
| --- | --- | --- |
| 06-03 exit | Choose a crossbar depth for a thread guide. | One bar needs 15–17 mm to control sag and seat the guide. The other needs 18–19 mm because stress controls its lower bound. |
| 09-01 debug | Compare a uniform sample of air before and after a software boundary moves. | Redrawing a box can change its volume by a factor of eight. All 64 choice combinations are checked for each of four records. |
| 09-02 debug | Record absolute pressure during compression of a sealed bellows. | A fixed gas inventory at the same reading temperature gives a curved trace. A line through the endpoints earns credit only for those endpoints. |
| 09-03 exit | Close a mixer cycle after a motor input and two heat transfers. | The complete cycle requires the jacket to remove 550 J in one record and supply 170 J in the other during the last step. |
| 01-03 exit | Sketch the travel and pause of a microscope stage. | One stage rests left of zero, the other right of zero. Both resume from their stopped position. |
| 02-03 apply | Reconstruct a film scanner’s two strokes from a velocity log. | The signed changes are −8 and 13 mm. Total travel is 32 and 37 mm. |
| 03-01 exit | Read a scale under a spring-loaded valve body. | Anchors stand on a separate frame. The springs lift one valve, lowering the reading to 146 N, and pull down on the other, raising it to 255 N. |
| 04-01 exit | Report a cable force and its equivalent couple at a locating pin. | Both holes lie to the left. Reversing the force reverses the signed moment. |
| 07-01 exit | Follow a painted mark on a slowing tape drive. | Circumferential speed gives tangential deceleration and the inward acceleration at the end of the interval. |
| 08-03 apply | Tighten a filter cap with 5% variation in installed preload. | Settings of 8–9 and 25–26 kN survive both limits. Each adjacent setting passes at nominal preload and fails at one end of the installation range. |
| 10-02 mixed | Record oil flow in two different time units. | The volume log reads 9.12 or 12 L/min. The mass log reads 0.1292 or 0.184 kg/s. |
| 10-04 apply | Set a wash pump with a minimum flow and maximum head. | Solving the two curve equations directly gives 57–63% and 71–72%. The original three-parameter pump records retain their original coefficients. |
| 11-02 exit | Cool a sensor panel with an adjustable fan. | The lowest passing coefficients are 10 and 15 W/(m²·K). Larger values meet the thermal limit but miss the minimum. |

The ordering task in 02-04 has two more procedures. One checker takes seconds, so a conversion comes before screening. The other exports a calibrated tick period only after screening, so the conversion has to wait. The tests check all 120 orderings of each procedure, along with all 24 orderings of the original four-step problem.

Another 35 pairs of practice problems cover calculations and constructions which lacked a direct follow-up. Each pair gives two genuinely different readings, geometries or load cases. The branch names and their links to prior work live in `src/bank/checks/index.ts`. The questions load only with the relevant chapter.

One family, 04-01 exit, already had both an original calculation and an alternate vector problem. Its third setup asks for a pure couple from opposed jets. This third setup has the label `workshop` and content version 3. It appears on both forms at seeds congruent to 3 modulo 5. The earlier vector problem still appears on the second and fourth residues. All three share one family ID, so a learner needs another family for independent evidence. The other 34 new pairs use the existing alternate convention.

`tests/bank/constructions.test.ts` reconstructs 68 numerical answers from the printed data. For example, it predicts sling tension from a right triangle, integrates a flexure force in small steps, enumerates all 16 tolerance-stack endpoints and checks both walls at limiting stock widths and center shifts. Its remaining two cases check the support reaction of a tethered puck against the vertical component of a cord. Each numerical companion rejects the correct answers and specific mistakes from every associated assessment problem and vice versa.

## Changes within an existing setup

Across 77 practice and transfer families, 135 setups now offer 136 further conditions. Each changes the correct response. For example, a centered load on a rigid rail now acts through a middle spring twice as stiff as either end. Equal compression leads to 80 N out of 160 N at the middle. The earlier equal-spring arrangement gives 30 N out of 90 N. The support count, model and symmetry are the same, but carrying the old load fraction into this case fails.

The new conditions include 77 single-choice, 28 multiple-selection, 20 matching, six ordering and four numerical questions. Cases in `src/bank/checks/variationsNN.ts` use seed residues 5 and 10 modulo 12 on their own setup. The gripper in 12-04 instead extends the original data list from three to five entries, varying both the slope and the load error. The original two opening seeds and all assessment cases are unchanged. A changed condition retains its setup and family for scoring.

`tests/bank/conditions.test.ts` checks all 410 deliveries of these conditions in the first 20 seeds on both forms, including 1,324 possible answers across the unique choice, matching and ordering exercises. It independently checks numerical results in 46 cases and compares the pool from each of 9,240 possible starting points over the common 60-seed cycle. Each 20-seed search finds every scenario on its form.

## Follow-ups to assessment decisions

A further 117 practice setups cover 286 assessment error positions. Each uses a pair of new conditions. A question about a clamped plate, for example, gives local contact pressures. In one setting the first sampled position fails. In the other all samples pass, but no reading establishes the pressure between them. The same total clamp force cannot decide either case.

In a second example, a trolley crosses a rail with a pin at one end and a roller at the other. One row of the support log gives the wrong total. Correcting either reading can restore the force sum. Only one correction also balances moments. A learner who fixes the wrong reading gets a reason to return to moments. A learner who exchanges the columns is asked to check how load position affects each support.

In the inspection exercise, both corrected readings fall within tolerance. One uncertainty interval touches an inclusive limit, while the other extends past its limit. The inspector can accept one part and must hold the other. A later question changes which end of the tolerance matters and which part needs a hold.

The workshop expansion kept the opening two seeds and all reserved items intact. Sixty-four of these setups occupy a previously unused alternate slot. The other 53 use the third setup, with version 3. Both conditions appear in any 20-seed search on each form. The usual residues are 6 and 11 modulo 12. The timed drop in 01-04 apply and the original controller procedure in 02-04 mixed need residues 6 and 11 modulo 20 to preserve their five-entry cycles. Three other families use 6 and 9 modulo 12 to keep earlier readings available at residue 11. These are 05-03 exit, 06-01 debug and 12-04 mixed.

A workshop still belongs to its original practice family. The static list in `src/bank/checks/reviews.ts` supplies the eligible keys, titles and reasons. The chapter modules supply the separate practice text. A migration check on this edition compared 19,200 deliveries with the preceding bank. All 7,680 protected deliveries and all 1,920 openings at seeds 0 and 1 matched exactly. Each earlier question kept its identity with or without its setup field. The check used snapshots of the earlier questions from all 315 changed seed positions. The two graders agreed on 1,108 synthetic responses, including the keys and the programmed wrong answers.

`tests/bank/reviews.test.ts` independently checks all 549 selection deliveries in the two-form seed sweep. Its references include pressure sums, torque and speed bounds, signed changes in calibration readings, entropy changes and the correct choice of a balance for a truss cut. The comparison against the corresponding protected problems includes stems, solutions and 802 displayed alternatives.

`tests/bank/review-numbers.test.ts` checks 150 numerical deliveries from the other 25 setups. It reads the givens, substitutes the reported value into a separate balance or geometric relation and checks the physical conditions. For example, the displaced floor reaction must balance the applied moment, lie inside the base and leave enough friction to prevent sliding. The suite also checks 302 pairs of assessment and practice readings in both directions. Neither a keyed answer nor one of the programmed wrong answers can solve its paired question.

## What changes after the first cycle?

A repeated record can reward memorizing the row that won. In the original tracker tables it was always frame C. The new records include cases where the largest horizontal shift, the largest signed sum and the greatest diagonal displacement belong to three different frames. The servo records distinguish energy returned from energy absorbed. Either direction can now have the largest magnitude. The plate comparisons include a hotter surface that rejects less heat because its surroundings are almost as hot.

The first cycle remains available on each form. The table counts distinct records after ignoring the shuffle of the choices. The seed ranges describe the first complete passage through the original records.

| Tasks | Original seeds | Earlier records per task | Records now | Repeat condition |
| --- | --- | ---: | ---: | --- |
| Placement 01-02, 05-01, 05-03, 07-02, 09-03, 10-02, 11-04 | 0–1 | 2 | 4 | Seeds 2 and 3 add the other quadrants, signs or direction of change. The cycle lasts four seeds. |
| Placement 09-02 | 0–2 | 3 | 5 | A sealed bulb cools at seeds 3 and 4, then the five readings repeat. |
| Placement 12-01 | 0–2 | 3 | 5 | Two positive clearances occupy seeds 3 and 4. Seed 5 retains its negative reading. The cycle lasts six seeds. |
| Cumulative 01-02, 03-03, 11-03 | 0–11 | 9 | 15 | Six original primary and three alternate records remain. Seeds 12–19 add four primary and two alternate records. |
| Cumulative 05-02, 06-01, 07-02, 07-03 | 0–5 | 6 | 10 | At seeds 6–9 the initial length can be fractional, shear can cross upward, torque can be negative and a replacement tool can be lighter. |
| Cumulative 09-04 | 0–5 | 6 | 10 | Seeds 6–9 change the reservoir temperatures while holding the reported efficiencies at 60% and 40%. |
| Cumulative 10-01 | 0–2 | 3 | 5 | At seeds 3 and 4 the first reading is below the water surface. Infer the surface gauge pressure by working upward. |

In the engine records, 60% efficiency exceeds the reversible ceiling between 600 K and 300 K. Between 900 K and 300 K the ceiling is two thirds. With a heat input of 1,350 J the maximum work then rises to 900 J. Outputs of 810 J of work and 540 J of rejected heat conserve energy and give a positive total reservoir entropy change. This is consistent with an irreversible cycle. The limits cannot predict whether a particular engine will achieve that performance. Another record reports 40% efficiency between 450 K and 300 K, above the one-third limit despite a closed energy balance. The independent check derives the minimum heat rejection from the reservoir entropy balance and checks all four margins in joules.

The mount question no longer identifies the replacement as heavier before the learner reads the two frequencies. The original six records still have their original exposure identities. In placement 12-01 the first three entries are −15, −25 and −35 μm. The later two are +31 and +47 μm. Their explicit version 2 retains the same primary setup. The app grades a stored draft or hand-in from its own snapshot. The original three-entry generator remains available as `clearanceV1` for historical comparisons. A line-to-line fit returns exactly zero in the measurement check. It would collapse the half-gap, signed reversal and unit distractors to one number, so it stays out of this assessment.

`tests/bank/earlierAssessments.json` contains reference digests from the prior bank for these 18 families. They cover 25 seeds on each form, including large saved seeds. The fixture reconstructs the original reading and choice shuffle. The check covers the issued wording, grade inputs, explanations, error labels and response IDs. The citation URL, allowed tools and prerequisites are excluded. The new data leave all 80 original conditions reachable and add 58. None of these changes creates a second family or releases a reserved question into practice.

## Assessment forms

All 96 chapter-test pairs use matching response types, purposes and difficulty levels. Each pairs a narrative with a data table in 83 cases or trace data in 13 cases. The reader exposes trace coordinates as an accessible table. A hand-calculated reference worksheet checks the first retake of all 96 pairs on both forms. Purpose and difficulty are editorial judgments. Actual response difficulty remains unmeasured.

Testing a form change after unequal numbers of attempts revealed 15 families where a previous answer could carry over. For instance, the same 4 s meeting time arose with a 12 m initial gap closing at 3 m/s and a 16 m gap closing at 4 m/s. The latter trial now starts at 17 m. The suite compares every distinct A setting with every B setting of the same family, totaling 1,127 comparisons. It checks the worked responses, tries numerical answers in both directions and examines all allowed design settings.

The retakes also change the physical decision. One sled now has a cable running down toward a guide. Another trial puts the point load directly over a support. A cut through two parallel truss bars calls for a perpendicular force projection. The column problem covers all four ideal end conditions across the two forms and their retakes. For one pin and one fixed end the reference test solves tan x = x for the first positive root and recovers K = π/x ≈ 0.6992, following [Walla Walla University’s derivation, equations 26–31](https://gab.wallawalla.edu/~louie.yaw/Documents/PinnedFixedColumn.pdf#page=6).

All 234 cumulative scenarios are reachable on the assigned forms. Each 24-item form covers two skills in each chapter and includes six tasks for each purpose. The first review found 29 cumulative families in which the answer stayed the same despite a changed prompt. Twenty-eight now present a different decision or application. The damping check varies the ratio of the two decay constants. Four additional calculations previously produced equal numbers in consecutive cases. These now change too, including a second sump measurement in which the water level falls. Tests compare the first retake in every skill against a separate reference and check every adjacent delivery in the 20-seed cycle. The cumulative retake keeps the initial response format, purpose, difficulty level and family.

The reference worksheet in `tests/bank/cumulative.test.ts` covers all 234 distinct prompts on the assigned forms. Its inputs are the printed problem, skill, assumptions and plotted or tabulated data. It computes 37 typed numerical answers and identifies 197 physical decisions or numerical comparisons. For each selected response it checks every alternative against that reading. The worksheet integrates the scanner command by Simpson’s rule, balances the moving beam load at every recorded station, reconstructs both rectangular sections at a common area and checks engine readings with both the heat balance and reservoir entropy. The model-selection checks use authored decision criteria. This is a second calculation and editorial review within the project.

Three model decisions illustrate how the retakes were checked. A shaft with a shoulder requires a local treatment, as described in the [University of Maryland torsion notes, section 9.3](https://huginn.eng.umd.edu/ebooks/ENES220_2018/resources/_pdfs_/Chapter_9_rev_6_5th_ed_11_6_2017-RJB_and_JWD_6.pdf). An internal printed passage with open ports uses a compatible [water-soluble support material](https://help.prusa3d.com/article/water-soluble-materials-pva-bvoh_162860). In the housing problem, unequal loads on mirrored pads invalidate the proposed [symmetry condition](https://doc.comsol.com/6.4/doc/com.comsol.help.sme/sme_ug_solid.07.066.html). All three questions state the assumptions needed for their decisions.

The ten families with design controls have 40 distinct parameter sets and 1,044 allowed settings in total. The first review checked 728 settings across the original six families. `tests/bank/practice-retake.test.ts` checks another 30, using a unit load at the guide to calculate sag independently. The next 190 settings are checked in `tests/bank/response-demand.test.ts` using force balance, the algebraic pump intersection and heat rejection. The revised air-cooled plate replaces 120 earlier settings with 216 settings that include two calibrations. The [plate checks](../tests/bank/workshop-revision.test.ts) evaluate both editions independently. For the solid shaft, the reference suite solves the diameter limits directly and compares the result with a simulated torque test at each integer diameter. On the revised rail drawing, deeper sections bend less but give the carriage less seating width. At seed zero, form A accepts 25–30 mm and form B accepts 20–24 mm. The revision also preserves the original two-condition scoring for saved drawings issued before the width requirement.

On the first retake, the joint designs permit 11–12 kN on form A and 20–21 kN on B after accounting for preload scatter. The pump speed ranges become 64–69% and 92–97%. Each test checks the valid endpoints, all settings between them and every inadmissible setting on the same control.

`tests/bank/blueprint.test.ts` checks 9,600 practice deliveries against the public planning index and 960 cumulative deliveries against the two purpose and demand tables. It compares 1,920 chapter pairs across the full seed cycle. For the comparison prompts it verifies both directions, both possible application branches on either side, eligible slots, time estimates and the absence of numerical answer cues. The angled-pull example also checks each projection independently.

`inspectFields` reads the submitted quantities and returns the positions of missing, malformed or out-of-domain entries. It uses the same input checks as the grader, including whole counts and design increments. A valid value on the wrong side of a design constraint stays unmarked during a sealed paper. The review test blocks access to keys, example errors, worked answers and simulation parameters, then checks all nine formats.

The pad callout and the deviation field of the dimension-chain test in 12-02 ask for a symmetric half-width. The entries `±0.105 mm`, `+/-105 μm` and `0.105` in the millimeter field describe the same quantity. A signed gap in the other field still needs a single value. The response keeps its original spelling in review.

In 35 problems, the requested gauge or absolute pressure may carry a matching reference. A reading of `−588.6 Pa gauge` agrees with `−0.5886 kPa(g)`. A label of `kPa(a)` instead gives the learner a chance to check the reference before the entry counts. The grader never adds an assumed atmosphere. Stress, pressure change and resisting force per area continue to take unqualified units.

A heater face temperature and the temperature at first contact are thermometer readings. Both apply the lower limit of −273.15 °C to new entries, including an unfinished draft saved without that limit. A cooling rate and a temperature change retain their own signs. Previously submitted grades remain in the record.

Only a design control with marked increments can use a nearby mark after conversion. For example, 0.94488188976378 in returns to the 24 mm setting on the rail. The limit is the smaller of 32 times machine epsilon at the scale of the reading and one ten-millionth of an increment. A fractional entry on the original whole-number scale remains invalid. The 948 settings yield 3,672 equivalent entries across the unit menus. The test compares readings, partial scores and feedback. It also rejects a real offset of one hundred-millionth of a step on each side of every entry.

The unit parser uses a closed vocabulary of quantities and preserves product signs. An SI prefix stays attached to its symbol. A user entering a joule for a moment receives a unit correction. A work calculation can accept newton meters. This follows [NIST SP 330, section 2.3.4](https://www.nist.gov/pml/special-publication-330/sp-330-section-2). Other checks distinguish Fahrenheit readings from increments, reject malformed products and underflow, and accept equivalent compact and spaced unit products.

The checks cover inverse powers in products such as kg m s⁻² and W m⁻² K⁻¹. The space in m s⁻¹ separates meters from reciprocal seconds. In ms⁻¹ the prefix stays with the second, so that entry cannot describe speed. See [NIST SP 811, sections 6.1.5–6.1.6](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-6-rules-and-style-conventions-printing-and-using). A bolt quantity or encoder reading must be a whole number with the appropriate count unit. Entering a fractional count prompts a correction before scoring.

The unit checks also compare mechanical horsepower, customary force, pressure and torque with [NIST SP 811, Appendix B.8](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8). The mass symbol `lb` uses the [avoirdupois pound](https://www.nist.gov/system/files/documents/calibrations/sp250-31.pdf#page=74). Use `lbf` for force. Specify `US gal` or `US gal/min` for a [231 cubic inch gallon](https://www.nist.gov/how-do-you-measure-it/how-do-you-measure-fuel-gas-pump). An ambiguous product such as `ft-lb` prompts a unit repair. The wrench case accepts 11.0634 ft·lbf.

The language check spans the stem, assumptions, hints, feedback, solution, choice labels and figure description for each generated instance. It covers articles before variable quantities. The revised pocket problem gives the area after the noun so a change from 60 to 80 mm² reads naturally. In statics, a downward pull at the free end can produce either sign when the hinge moves. Its correction now describes the nonzero arm. In heat transfer, the interface question asks about steady energy transfer without presupposing a discontinuity in heat rate.

## Calculator unit checks

`unitChoices` puts the rig’s original unit first. A shorter menu of compatible units follows. A ratio with no printed unit uses the display name “Ratio”. A percentage of rated speed and a percentage of the move keep their own named fractions. Gear teeth, printed paths and magnification each retain their original label. An unqualified gallon has no default volume. The menu specifies US gallons.

`convertQuantity` requires a finite value and a compatible source and destination. It rejects a nonfinite result or the loss of a nonzero quantity to underflow. It keeps thermometer readings separate from temperature increments. For example, the conduction rig reports a source temperature and two temperature drops. Changing the absolute source reading from Celsius to Fahrenheit involves an offset. An 18 °F drop represents 10 K. A coefficient of 18 μm/(m·K) becomes 10 μin/(in·°F) because the interval is in the denominator.

The text parser can use the context of a question. An answer of “18 °F” for a temperature drop means a Fahrenheit interval. A calculator menu instead requires explicit interval labels for both sides of a conversion. A similar distinction keeps joules off the moment menu while still allowing a work answer in newton meters.

`tests/bank/units.test.ts` checks 202 scalar controls and 294 model readings by key. It exercises the bounds, defaults, preset configurations, selector branches, design settings and plot units. The numerical checks include 60 rpm/s = 2π rad/s² and the squared flow-rate factor in a pump curve. The parser and selector round trips are software checks. They do not certify a physical instrument.

## Free-body construction

The four construction families use a named body and a set of possible forces with written directions. Learners select the actions that belong on that body. A correct partial selection prompts a question about a missing interaction. For instance, a parcel moving with a cart needs a horizontal force even though there is no relative slip. The follow-up asks which contact could accelerate the parcel. A selection that includes an incorrect force receives the explanation for that choice. The construction follows [OpenStax on free-body diagrams](https://openstax.org/books/university-physics-volume-1/pages/5-7-drawing-free-body-diagrams) and [Engineering Statics on support reactions](https://engineeringstatics.org/Chapter_05-free-body-diagrams.html).

The first sled draft specified continuing contact. At the onset of lift, however, the sled could still touch the floor with zero normal force. Each new trial gives a 100 N weight, 40 N rope tension and no vertical acceleration. The four force directions give normal reactions of 80 N, 76 N, about 134.64 N and 132 N. The beam trial places both end supports at the same height and the 20 N pull on their common line. The pull has zero moment about both supports. The pin supplies the horizontal reaction, and each support carries 50 N vertically.

`tests/bank/forces.test.ts` selects the required interactions from the printed words and table data alone. It compares the resulting labels with the vector components, checks the force and moment balances and tries all 896 checkbox combinations across 12 distinct scenarios. Each admits one full-credit set in any order. It also tests the signed hold-down force at an anchored pin, unilateral pad reactions, a guided plate, a fixed wall and two different stiffness distributions that both satisfy the same equilibrium conditions on a three-spring rail.

To repeat the browser check, start the development server with `npm run dev -- --port 5274`. Run `node tests/bank/keyboard.mjs` in another terminal with the installed Playwright browsers. Set `MM_TEST_URL` to use a different local port. The script checks the written direction labels, keyboard focus, the selected-force count, partial feedback, revision, save and reload, withholding results before submission, and the score and explanation after submission. The accessibility scan covers the answer region. The exercise uses emulated viewport sizes. A physical device and assistive technology user study are separate checks.

Local passes covered Chromium at 360 px in Paper and 768 px in Dark, WebKit at 360 px in Dark and 1440 px in Paper, and Firefox at 390 px in Dark. Each pass used reduced motion and included the two upward tow angles and both downward tow retakes. The keyboard check selected forces with Tab and Space, using Option-Tab in WebKit on macOS. The automated scans reported no violations in the tested answer regions.

## Chapter review notes

- **01, Measuring motion.** The initial speed test repeated the earlier diagonal calculation. Its replacement recovers a missing signed channel from magnitude and direction, including a downward return in B. The turning point in the position sketch now has a nonzero parked coordinate in both forms. The sampled-curve check catches an incorrect return to the zero line.

- **02, Calculus.** Replaced a repeated origin-offset prompt with a smooth cubic whose tangent is horizontal at one instant without a reversal. Swapped a second polynomial derivative for a local prediction over a millisecond interval. The camera optimizer tests the shortest integer command against the adjacent infeasible setting. One later application optimizes a folded tray’s area. The alternate asks for an open box of greatest volume, so the distinction between one and two shrinking base dimensions matters.

- **03, Forces and energy.** Separated two near-duplicate pulse tests. The second now updates momentum through braking and a later recoil pulse, so a plausible “stop” answer fails. The bumper check distinguishes mean force from the peak. The construction names the isolated body and describes every arrow in words. Direction checks cover all four tow angles, the reaction on the rope and the reversed friction force. The work exercise now specifies the signed force component and direction of travel.

- **04, Statics.** Removed a pin-force answer collision by separating vertical and horizontal component values. Specified the upper tie height and the weight’s horizontal arm in the cabinet transfer. The three-spring concept question declares contact, symmetry, free heights and unknown stiffnesses. Force and moment balance alone cannot choose the center reaction. The signed wrench example checks the wrong full pull, opposite sign, incorrect angle projection, moment arm alone, wrong unit and both inverse angles.

- **05, Material behavior.** Replaced an implausible metadata distractor with crosshead speed. Distinguished original and instantaneous area on the coupon and checked the 0.2% proof-stress construction against its own source. The shaft design now checks the stock diameter immediately below the claimed optimum, together with separate shear and angular criteria.

- **06, Beams and stability.** Changed the mast chapter test from a second direct Euler calculation to identifying the end condition from an observed load. Kept the signed conventions for a wall connection explicit. The rail case checks area redistribution separately from the stress-to-deflection comparison. The beam constraint accepts multiple depths with acceptable readings.

- **07, Motion and vibration.** Replaced a second peak-counting problem with a frequency shift after a mass change. The force-driven displacement peak and the free oscillation have different frequencies. Both now have explicit conditions. The calculation checks cover the revolution conversion, reflected inertia, peak intervals, viscous units and ring-down envelope.

- **08, Machine design.** The output speed follows the tooth counts, while shaft power determines delivered torque. Replaced a torque-only efficiency distractor that exceeded 100% and added the physical upper bound. Replaced a repeated stiffness calculation with a limit on coating settlement derived from installed tension. Checked the full preload setting range, including both ends of the scatter band. The tighter seal requirement on form B permits 17–18 kN against 13–16 kN on A. The fatigue calculation crosses the separation threshold on one test and remains clamped on the other. Direct bolt-force ranges give the reference amplitudes in both cases.

- **09, Thermodynamics.** One pressure trace initially made two area errors numerically indistinguishable. The revised baseline separates the rectangle from the extra triangle. A 50% reversible-limit case made cold temperature divided by efficiency give the correct answer accidentally. Form B now uses 45%. The equilibrium tests contrast a spatial temperature gradient with a gas that warms uniformly over time. The insulated vessel specifies where the heater battery sits so the work crossing the boundary is determinate. The reference checks independently follow clockwise and counterclockwise work, gas loss with cooling, and signed entropy transfers.

- **10, Fluids.** Corrected the upper speed allowed by the first pump curve after substituting the head ceiling into the system equation. Every whole-percent setting is checked for both forms. A layer-depth variant initially pushed a listed subtraction error outside the model. The revised pair keeps that distractor within bounds. Added a millimeters-per-minute conversion after the independent sump check exposed a missing unit.

- **11, Heat transfer.** Replaced a second direct radiation-rate question with a cold component whose area must be inferred from a negative outward meter reading. The two signs cancel to give a positive area. Limited the uniform-temperature screening exercise to the stated Biot criterion. A failed screen does not determine temperature or safety.

- **12, Engineering judgment.** Tightened absolute tolerances for large nominal sizes with small allowed deviations. A default percentage tolerance would have accepted a visibly wrong fit and a shrinkage correction based on the wrong reference. The discrepancy problem now asks for a normalized comparison after combining standard uncertainties. The fit test checks the sign after separate thermal expansion of the opening and guide. The alternate cases distinguish guaranteed clearance from a transition fit and compare first-order with second-order convergence.

## Entry review before submission

An open paper can point to missing fields, conflicting units, duplicated ordering choices and unavailable design settings. [Entry review](../src/core/entryReview.ts) has no need for an expected value, solution, error clue or simulated result. The test can still be handed in. A valid wrong answer receives no special treatment before submission.

Design controls keep the typed value through a reload. The slider, simulated readings and grader use the same marked setting. If the entry falls between marks or outside the range, the slider shows its labeled starting position and the readings stay blank until the learner corrects it. A quantity can contain up to 100 characters, including its unit. Longer pasted entries trigger a warning so that dropping a final digit or unit cannot change the result.

A rail depth of 24 mm can be entered as 0.024 m. In inches the decimal repeats, so 0.944881889764 in also selects that mark. Keep at least 12 significant digits when a unit conversion repeats. A terminating conversion must be exact. The [entry checks](../tests/bank/design-entry.test.ts) exercise all 1,044 allowed positions across 40 designs. They check 3,864 converted readings (398 pass the engineering limit and 3,466 fail), 7,728 readings just off a mark and 2,088 pasted fractions that would round to a mark in floating-point arithmetic.

Bolts and encoder counts are whole quantities. On a newly issued question, even 4.000000000000000001 bolts calls for a correction. Entering three bolts is a valid response that the engineering model can assess. Each question saves its entry rule. Older papers retain the original checks and marks, and the comparison report skips pairs that used different rules. Measurement tolerances remain as printed.

The parser distinguishes a gauge reading from an absolute pressure, a temperature change from a thermodynamic temperature and a symmetric half-width from a signed nominal size.

### Grading a limit

A 10 mm bolt must hold between 12 and 20 kN of preload. The nut factor can lie anywhere from 0.16 to 0.22. With the simplified relation T = KFd, the highest nut factor gives the lowest preload for a specified torque. At that end, 0.22 × 12,000 × 0.010 gives a minimum of 26.4 N·m. The lowest factor sets the other end at 0.16 × 20,000 × 0.010 = 32 N·m. A 26.3 N·m setting could leave the bolt below the minimum. Rounding to the nearest whole unit would change the decision.

The [field rule](../src/bank/boundary.ts) travels with the issued question. For a finite decimal, compare the submitted value in the requested units before rounding to binary floating point. A unit conversion with a nonterminating decimal has a separate allowance. For a calculated estimate involving a root, logarithm, π or repeating quotient, the question identifies the boundary and requests agreement within 0.05%. Credit for the estimate does not establish that a proposed setting would pass. The worked solution explains when to round down to respect a maximum or up to respect a minimum.

The [limit checks](../tests/bank/decision-bands.test.ts) cover 1,201 exact cases, 339 estimates and 1,345 equivalent entries in other units. The [comparison history](../src/core/attemptComparison.ts) keeps earlier marks visible and leaves out pairs graded under different limit rules when it reports a change in performance.

### Reading a supplied trace

The [observation plot](../src/ui/observationPlot.tsx) presents the points printed in the problem. Use the table beneath it for exact values and keyboard access. Separate positions in an encoder calibration or a fixture setup stay separate. For a continuous record, a line joins consecutive readings. Neither view displays a fit or the target answer. The [plot tests](../tests/bank/observations.test.ts) compare coordinates, scales and labels in 620 deliveries across 24 families.

In the alternate heat-engine transfer, a shaft meter and the rejected heat cover several cycles. The learner has to find the work per cycle and recover the heat input before judging a change. A missed cycle count and a missed energy balance call for different [follow-up questions](../src/course/coach/chapters/09.ts). The earlier single-entry version keeps its original answer and feedback on resume.

## One clock, two drops

For two falling objects, compare velocities at the same instant. If the second object was released later, starting a separate clock for each drop erases the effect you want to measure. In the revised 01-04 paper a change of observer reverses the reported direction. Test the sign again at a later shared instant. The common gravitational contribution cancels.

Other revised questions require a student to track momentum through two pulses, move a moment datum and distinguish a change in shaft stiffness from a change in torque. The finned cooler reports exposed-base capacity and ideal fin output at the temperature limit. A learner has to decide how much of the second reading to credit. The [comparison checks](../tests/bank/workshop-revision.test.ts) recompute 42 earlier and 64 current scenarios from the printed information and exercise 201 specific wrong responses. There are 23 families whose opening response format or size can change enough to exclude a matched comparison.
