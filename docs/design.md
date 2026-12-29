# Chapter design reviews

Each fourth experiment has a design review at `/challenge/NN-04`. The original and revised requirements use the same instrument as the free experiment. The working controls are saved separately from free play. The two written reviews have independent drafts.

The original implementation tested physical feasibility but let a self-check award a point for reasoning. The revised review asks for a recommendation between two concrete settings, a numerical check with units, and a measurement that distinguishes two explanations. A learner can also submit an unsuccessful run or save a design before attempting the evidence questions.

## What the three points mean

1. The submitted design A meets the original brief.
2. A submitted design meets the changed requirement.
3. On one feasible submission, the learner correctly ranks A and B, computes the requested quantity for B, and selects a discriminating test. Partial checks remain visible. Checks from different attempts do not combine into a point.

A design can meet the brief even if the reviewer recommends the alternative. The point for the brief concerns A. The evidence point concerns the quality of the comparison. Neither the text nor the self-review box affects these points. The four open-ended responses belong to a human reviewer. These exercises produce no independent recall or retention events.

The two worked examples in the existing model card reveal both briefs. Opening that section marks both drafts as supported. Attempting an evidence question and seeing feedback marks subsequent submissions of that brief as supported. The saved review records what was available before that submission. Looking at readings is part of the instrument task.

## What changes in each review

The table follows the authored reference setups in [the engineering library](rigs.md). It gives the answer for the generated **proposal B** in those examples. A learner's own settings can produce a different comparison, a tie or a pair of failed designs. The test questions each have three authored options, with feedback for every selection.

| Machine | Original priority and B check | Changed priority and B check | Observations that distinguish explanations |
| --- | --- | --- | --- |
| 01 · Returning tray | Allow a late gate. B leaves 75.00 mm at the opposite edge. | Allow an early trigger. B leaves 130.72 mm at the other edge. | Compare the panel at one floor mark in both directions. Separate the command, release and contact timestamps. |
| 02 · Camera move | Lower peak speed. B leaves 0.040 m/s² on the steepest ramp. | Lower acceleration demand. B leaves 0.070 m/s below the speed ceiling. | Resolve speed between markers. Compare a second position record with the encoder at the joins. |
| 03 · Buffer | Lower peak force. B leaves 30 mm of travel. | Save stroke. B leaves 1.087 N below the peak limit. | Compare speeds halfway through braking. Record sled and payload accelerations together. |
| 04 · Light stand | Increase reach. B has 125 N to theoretical lift, with sliding earlier. | Leave more push before either limit. B has 28 N to lift. | Compare slip with the instant the foot unloads. Change grip alone at fixed height. |
| 05 · Drive shaft | Reduce mass. B leaves 0.08640° of lag allowance. | Reduce lag. B leaves 292.86 g below the mass limit. | Measure shaft and coupling angles separately. Compare local wall thickness with local twist. |
| 06 · Mast | Fit a shallower slot. B clears the required threshold by 1.130 kN. | Raise the weaker Euler threshold. B permits 1,042.48 N at the given ratio. | Check both section directions. Measure base angle separately from tip displacement. |
| 07 · Print head | Save command time. B leaves 4.985 µm below the residual bound. | Reduce free motion. B leaves 4.936 µm below the periodic allowance. | Measure settled periodic amplitude. Mute the commanded input to separate an external disturbance. |
| 08 · Joint | Reduce bolt stress. B leaves 0.29167 kN beyond required clamp. | Preserve clamp. B leaves 27.625 MPa below the stress ceiling. | Separate installed tension from closed-joint slope. Observe clamp and bolt force as the pull peaks. |
| 09 · Piston | Lower peak pressure. B has 0.283 J of external heat allowance at its actual work. | Preserve work. B has 5.210 kPa pressure margin but misses the efficiency requirement. | Compare loop area and external heat. Record absolute pressure at the end of heating. |
| 10 · Coolant loop | Preserve the weaker flow surplus. B lacks 6.73 mm of branch head. | Reduce input power. B sends 0.09165 L/min more than required through the restricted path. | Distinguish total flow from both cooler flows. Measure branch head and flow together. |
| 11 · Enclosure | Take the more conservative allowable fit. B begins cooling at −1.175 K/s. | Lower the final temperature. B is still warming at 0.01781 K/s and exceeds the timed limit. | Use an initial power step to check heat capacity. Log internal and surface temperatures over an extended run. |
| 12 · Carriage | Reduce play. B has 14.193 µm beyond the minimum running gap. | Preserve hot clearance. B has 115.3 µm extra wall width per side at 20 °C. | Reserve new fixture temperatures for validation. Measure a separate tight pair at 75 °C. |

## Inspecting an outcome

- Apply required settings replaces only the controls specified by the current brief. It leaves the design variables, sensor choice and prediction to the learner. A design that still meets the new brief can earn credit unchanged.
- B is a nearby proposal generated from A. The velocity comparison normally redistributes three markers at fixed area. The lamp comparison includes the limiting-mode prediction appropriate to B. At a control boundary the proposed increment can reverse. The review always lists the actual changed values.
- Each proposal goes through the existing rig validator and full-run feasibility check before ranking. When both pass, the declared priority resolves the choice at the stated precision. Signed margins keep sub-tick misses visible. Sliding or lifting exactly at 300 N fails, while meeting the minimum clamp exactly passes.
- The numerical field uses the course unit parser. A bare value inherits the requested unit. Incompatible units and unknown syntax retain the entry and invite correction. The quantity check uses its listed absolute tolerance after conversion. The tolerance never changes a physical acceptance threshold.
- Each saved review has its own replay with a decision marker, a short slow replay, reversal, and a note pinned to a reading. A force sweep reports force, a thermal history reports time, and a cycle reports phase. The summary names criteria such as RMS error that require more than one frame.
- The comparison starts with the earliest valid submission for that machine. Ties use the stable review identifier. When the briefs differ, the middle column applies the selected conditions to the first choices. This separates the changed conditions from the effects of redesign.

## Record compatibility

A review still saves a `run` and a `design` record. The optional version 1 assessment freezes the settings and decision, the support flag, the four check results and the normalized decision position. Reopening a review recomputes the evaluation from its frozen controls and submitted answers. A pre-assessment review can recover feasibility from its original linked run. It cannot receive a retroactive evidence point.

The optional draft basis binds all three answers to the exact controls. Changing a control withholds those answers, and restoring it brings them back until a different comparison is answered. Prose remains editable. A separate notebook entry keeps the review and score unchanged when a diagnosis is added. A rejected save identifies which step failed and keeps the draft. A retry with the same controls reuses an already saved run.

The chapter ledger uses the keys, revisions and timestamps of the chapter's submitted reviews and linked runs. Unrelated notes, draft keystrokes and playback leave that cache intact. A new or imported submission invalidates it. The cache lasts only for the mounted page.

## Technical review notes

- A 0.639999 m/s first marker can appear identical to 0.64 m/s in the compact stop reading. The review now shows a −0.001 mm margin for the former and “At limit” for the latter.
- Reducing torque on the revised joint from 28 to 27.5 N·m leaves exactly 0.50 kN of clamp. The alternative passes even though a further reduction would run out of clamp.
- The returning tray still catches after the chute rises if the original 3.00 s release is kept. Changing the required height is enough for this design. The changed brief tests the resulting motion instead of demanding an arbitrary edit.
- Subtracting two widths near 40 mm can move a 0.40945 mm gap just below a decimal halfway point in binary arithmetic. The carriage ranking removes this cancellation noise. The actual gap and fixture checks retain the solver's native values.
- The original thermal record uses 61 samples. The largest error identifies a useful replay instant. The full RMS error determines the fit. The revised record instead tests temperature after 180 s, when the case may still be warming.

When changing a challenge, update the fixed controls in `conditions.ts`, the proposal in `trial.ts`, and both priorities, quantities and probes together. A change in the meaning of saved answers requires retaining the old adjudication and introducing a new assessment version. Update the independent formulas and the two alternative setups in `tests/design/engineering.test.ts`.

## Verification

Run the focused numerical and record suite with `node --import tsx --test tests/design/*.test.ts`. The engineering tests use separate physical calculations for 24 reference comparisons and a second feasible setup per brief. These include a phasor check on the printer, a direct hydraulic calculation and a separate midpoint integration of the nonlinear cooling model. The limit tests cover boundary controls, manual off-tick input, ties, changed requirements, timestamps and all 72 diagnostic choices. The record tests include old guest archives, a missing run, partial submissions, corrupted evidence and interrupted writes.

With a development server available locally, run `MM_TEST_URL=http://127.0.0.1:5274 node --import tsx tests/design/workshop.ts`. Use `MM_BROWSER_CHANNEL=chromium` for Playwright's bundled Chromium. Optional `MM_DESIGN_IDS=02-04,08-04` restricts machines. Optional `MM_DESIGN_AXE=1` adds accessibility checks. The local test uses a fresh temporary profile, blocks external requests, and saves no media. The browser suite also includes the joint review through the project shelf.

The checks verify the classroom models, submitted evidence and browser behavior. They do not certify physical hardware or substitute for a technical review by an instructor.

## Replaying a boundary decision

Fixed settings are part of a chapter brief. For example, changing the friction coefficient by 0.00000001 on the original lighting stand can separate two limits that coincide at the required setting. The required inputs, computed thresholds, margins and replay marker must agree. The [boundary examples](../tests/design/boundary-review.test.ts) include an overspeed command, a stroke just beyond the allowed travel and a catch at the turn itself. A catch on the return must happen strictly after that turn.

The shelf lists the verdict at submission. When a calculation on the saved settings now differs, the [replay](../src/design/replay.tsx) shows the earlier and current verdict for each changed check. It preserves the original answers and decision notes. Current standing depends on the controls and current model. An older record cannot establish feasibility by its saved pass flag alone. The [record tests](../tests/design/records.test.ts) and [import exercise](../tests/browser/design.spec.ts) cover this case.

## Can one adjustment fix it?

Open the [coolant case](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/challenge/10-04#one-change) on the protected workshop. Leave the pump at 94% and predict how many valve marks meet all three flow requirements. With 20% bypass the bypass itself receives only 0.992 L/min. At 25% both coolers fall short. A sweep of the remaining marks also finds no passing position. Type 22% and check all three rates. The controller can hold an intermediate position even though the slider does not offer one there.

The [brake case](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/challenge/03-04#one-change) also has no passing marks. The answer between marks is different. A triangular braking force under the 78 N limit needs at least 48/78 s to deliver 24 N·s. The symmetric history gives an average speed of 1 m/s. The shortest stop needs more than the available 0.52 m. A finer timer cannot fix that conflict.

Each brief has a separate [starting case](../src/design/adjustment/cases.ts). All 24 start with one or more unmet requirements. Eight have no passing marks, eight have exactly one and eight have several. The [enumeration](../src/design/adjustment/scan.ts) keeps every other control fixed and reports disjoint groups separately. The learner can freeze a copy of the current design, choose a free control and try the same question on that copy. A manually typed test runs separately and never changes the number of passing marks. Viewing the results records support. The exercise awards no points.

## The second proposal

[Early](../src/design/proposals/early.ts) and [late](../src/design/proposals/late.ts) chapter proposals vary the control that matters to the decision. For all 24 briefs the tests find a pair of feasible machines in which A wins and another pair in which B wins. A tied ranking stays a tie at the published precision. Failing either requirement takes precedence over the ranking.

One example shows why keeping both settings matters. At a 4.95 ms split delay, the first edition proposed 4.94 ms. The newer exercise proposes 4.96 ms. The learner who selected the earlier passing command can give opposite recommendations for those two comparisons. Old work keeps its original question. See [record compatibility](continuity.md).

The [first six chapters](../tests/design/early.test.ts) include a bounded search of the velocity sums and independent computations for the mechanical constraints. The [last six](../tests/design/late.test.ts) compare 126,272 trial settings with independent keys. The [one-control tests](../tests/design/adjustment.test.ts) check 6,935 individual positions and the expected passing sets. These counts describe simulated cases, including failing settings.
