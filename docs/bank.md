# Assessment workshop

The public API lives in `src/bank/index.ts`. Call `await getItem('04-01','apply',0,'A')` to reproduce the wrench example. Store the full serializable question at issue time to preserve an old test during a content update. Family IDs do not change with form or seed. The course DAG supplies prerequisites.

Practice uses `concept`, `apply`, `debug` and a separate `exit`. The adaptive probe is `diagnostic`. Reserve `transfer` for a later unfamiliar application. `mixed` draws a different task. Each eight-item chapter test uses `test1` and `test2` across all four chapter skills with form A or B. Each cumulative test uses `exam`, skills 01 and 03 on form A and 02 and 04 on form B. Never count a changed seed or form as a new family.

## Scoring notes

- `grade` distinguishes a missing or physically invalid entry from a scored attempt. The grader accepts a signed decimal, optional exponent and optional compatible unit. Bare numbers take the requested unit. It never evaluates expressions. A 0.5% relative or 1e−8 absolute tolerance is the default, with per-item overrides.
- Multiple selection earns the proportion of true choices found minus the proportion of distractors selected, floored at zero. Selecting everything gives zero. Ordered and matched responses receive credit by correct position. Vectors and sampled curves receive credit by correct coordinate. Designs use each declared constraint, with full credit for any feasible combination.
- `simulate` exposes readings before a design submission. It hides pass/fail information until grading. Scoring, explanations and hints must stay out of the exam display before submission. Answer checks run on the client for formative use.
- An error pattern names one possible interpretation. Corroborate it with a different family before recommending a targeted repair. Explanations and corrections always remain available after submission.

## Verification journal

The editorial and numerical checks below are agent reviews. External expert review and a learner study would supply additional evidence. All question text, diagrams and distractors are original. Item source links identify the applicable engineering reference. The numerical tests run with Node 24 and `node --import tsx --test tests/bank/*.test.ts`.

Three early collisions illustrate the review process. A shuttle’s resting coordinate coincided with zero in one form, making the “reset during dwell” answer correct. The initial position now avoids that overlap. A pin reaction question had vertical and horizontal components in a 2:1 ratio, so the vertical reaction produced the correct horizontal magnitude. The load pairs now separate those cases. The unit parser initially treated m·N and mN as the same symbol. It now accepts the first as a torque and the latter as millinewtons.

## Regression coverage

Run `node --import tsx --test tests/bank/*.test.ts` from the repository root. The integrity suite constructs 25 deterministic seeds in each of two forms across 480 families. Those 24,000 checks exercise the answer rules and variant construction. They do not represent 24,000 authored problems. The reference suite independently checks numerical answers in each of the 48 skills.

Form A at seed zero contains 240 single numbers, 24 vectors, 4 sampled curves, 164 single selections, 20 multiple selections, 13 matching sets, 5 orderings, 4 force diagrams and 6 constraint problems. Those 480 instances have 1,206 specified error responses. Single selection, multiple selection and force diagrams have individual feedback for every wrong choice. The tests check that each such choice gets a distinct correction. An unlisted numerical miss starts with a hint unless its magnitude, sign or scale supports more specific feedback.

Each skill offers five regular practice families. The conceptual check has level 1, three have level 2 and one has level 3. The harder task may be a debugging exercise, a calculation, an integrated review or an exit task. In the wrench lesson, for example, a learner must account for two possible directions that give the same signed moment. The regression test requires all three levels for every skill.

The unit parser uses a closed vocabulary of quantities and preserves product signs. An SI prefix stays attached to its symbol. A user entering a joule for a moment receives a unit correction. A work calculation can accept newton meters. This follows [NIST SP 330, section 2.3.4](https://www.nist.gov/pml/special-publication-330/sp-330-section-2). Other checks distinguish Fahrenheit readings from increments, reject malformed products and underflow, and accept equivalent compact and spaced unit products.

The language check spans the stem, assumptions, hints, feedback, solution, choice labels and figure description for each generated instance. It covers articles before variable quantities. The revised pocket problem gives the area after the noun so a change from 60 to 80 mm² reads naturally. In statics, a downward pull at the free end can produce either sign when the hinge moves. Its correction now describes the nonzero arm. In heat transfer, the interface question asks about steady energy transfer without presupposing a discontinuity in heat rate.

## Chapter review notes

- **01, Measuring motion.** The initial speed test repeated the earlier diagonal calculation. Its replacement recovers a missing signed channel from magnitude and direction, including a downward return in B. The turning point in the position sketch now has a nonzero parked coordinate in both forms. The sampled-curve check catches an incorrect return to the zero line.

- **02, Calculus.** Replaced a repeated origin-offset prompt with a smooth cubic whose tangent is horizontal at one instant without a reversal. Swapped a second polynomial derivative for a local prediction over a millisecond interval. The camera optimizer tests the shortest integer command against the adjacent infeasible setting.

- **03, Forces and energy.** Separated two near-duplicate pulse tests. The second now updates momentum through braking and a later recoil pulse, so a plausible “stop” answer fails. The bumper check distinguishes mean force from the peak. Free-body choices explicitly identify which body receives a contact force.

- **04, Statics.** Removed a pin-force answer collision by separating vertical and horizontal component values. Specified the upper tie height and the weight’s horizontal arm in the cabinet transfer. The three-spring diagnostic now declares contact, symmetry, free heights and unknown stiffnesses. A force balance alone cannot choose the center reaction. The signed wrench example checks the wrong full pull, opposite sign, incorrect angle projection, moment arm alone, wrong unit and both inverse angles.

- **05, Material behavior.** Replaced an implausible metadata distractor with crosshead speed. Distinguished original and instantaneous area on the coupon and checked the 0.2% proof-stress construction against its own source. The shaft design now checks the stock diameter immediately below the claimed optimum, together with separate shear and angular criteria.

- **06, Beams and stability.** Changed the mast chapter test from a second direct Euler calculation to identifying the end condition from an observed load. Kept the signed conventions for a wall connection explicit. The rail case checks area redistribution separately from the stress-to-deflection comparison. The beam constraint accepts multiple depths with acceptable readings.

- **07, Motion and vibration.** Replaced a second peak-counting problem with a frequency shift after a mass change. The force-driven displacement peak and the free oscillation have different frequencies. Both now have explicit conditions. The calculation checks cover the revolution conversion, reflected inertia, peak intervals, viscous units and ring-down envelope.

- **08, Machine design.** The output speed follows the tooth counts, while shaft power determines delivered torque. Replaced a torque-only efficiency distractor that exceeded 100% and added the physical upper bound. Checked the full preload setting range, including both ends of the scatter band. The fatigue calculation crosses the separation threshold on one test and remains clamped on the other. Direct bolt-force ranges give the reference amplitudes in both cases.

- **09, Thermodynamics.** One pressure trace initially made two area errors numerically indistinguishable. The revised baseline separates the rectangle from the extra triangle. A 50% reversible-limit case made cold temperature divided by efficiency give the correct answer accidentally. Form B now uses 45%. The reference checks independently follow clockwise and counterclockwise work, gas loss with cooling, and signed entropy transfers.

- **10, Fluids.** Corrected the upper speed allowed by the first pump curve after substituting the head ceiling into the system equation. Every whole-percent setting is checked for both forms. A layer-depth variant initially pushed a listed subtraction error outside the model. The revised pair keeps that distractor within bounds. Added a millimeters-per-minute conversion after the independent sump check exposed a missing unit.

- **11, Heat transfer.** Replaced a second direct radiation-rate question with a cold component whose area must be inferred from a negative outward meter reading. The two signs cancel to give a positive area. Limited the uniform-temperature screening exercise to the stated Biot criterion. A failed screen does not determine temperature or safety.

- **12, Engineering judgment.** Tightened absolute tolerances for large nominal sizes with small allowed deviations. A default percentage tolerance would have accepted a visibly wrong fit and a shrinkage correction based on the wrong reference. The discrepancy problem now asks for a normalized comparison after combining standard uncertainties. The fit test checks the sign after separate thermal expansion of the opening and guide.
