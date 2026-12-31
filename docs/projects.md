# The three film-crew design reviews

The directory lives at `/projects`. The three working reviews live at `/projects/rover`, `/projects/ghost` and `/projects/cooling`. Each page publishes the brief, available changes, assumptions, equations, sources and limits. All numbers are simulated. The authoring notes below include the solutions that the interface withholds until submission.

## Shared contract

Each case has a pure `run(values)` returning full-precision design checks, summary metrics, a time-indexed trace, annotated tables and a short independent check. Units enter and leave at the declared boundaries. Sliders, numeric fields, selectors, transport controls and event jumps work without a drag gesture. Pausing the replay does not move the grading instant. The screen shows current and baseline values for the same physical time, preserving the conditions of the previous run. Opening a submitted link leaves the current draft alone. Editing a copy or starting another brief explicitly replaces the working draft.

The shelf stores `portfolio:<id>` records through the shared vault. `project:<project>` holds the editable draft. A link with `?run=<id>` validates the edition, route, control limits, answer types and original decision before recomputing the review. The current edition is `studio-1`. A later change to the governing model or scoring should retain this solver for old records and select the appropriate edition on restore. Existing code rejects unknown editions. Submission records contain no reference answer text. The solution is concealed in the learner interface until the learner requests it after a submission. These practice reviews are client-side and unsuitable for secure examination.

Each original review offers four points. The selected physical explanation and a quantity checked in compatible units earn one each. Any feasible solution earns the full design point when there is no secondary objective. For an optimization, feasibility earns half and matching the minimum earns the remaining half. The fourth point is explicitly self-assessed against a criterion after writing a comparison. No text classifier is used. The revised review preserves the linked original result. Each of the four new checks contributes one quarter of the fifth point. Shelf status describes whether the design met its requirements, including an objective where applicable. Opening a worked comparison, a missed calculation or a missed model explanation marks subsequent attempts on the same brief as supported. These records do not claim independent course mastery.

## Read the machine and the graph

Use the time control to choose the instant, then switch views without moving the clock. Each replay gives the physical duration and the time it takes to watch at the selected speed. Playing it backwards leaves the readings at each instant unchanged. Enlarging the drawing pauses the replay. The table gives the values used to draw each trace. Both the original and revised briefs use the same model for the drawing and the numerical checks.

| Project | Drawing | First comparison | Second comparison |
| --- | --- | --- | --- |
| Rover | Hoist and rail section | Trolley load and line tension | Stress and sag as fractions of their own limits |
| Ghost print | Cutter crossing the upright of an F | Actual and requested heights along the face | The recorded release and the fitted response |
| Cooling | Cutaway of the sealed case, fins and fan | Temperature of the camera module and heat sink | Fan and duct behavior |

The drawing labels enlarged movement and illustrative motion. The failure notes and comparison views keep their own settings. A new control setting changes the draft and leaves an earlier submission intact.

## Inspect a decision

The first review can be a failed trial. Progress opens each submission at its saved time. The replay action selects a reproducible decision point and waits for input. It can be the frame just past a limit, the worst release-fit sample, the last drive step or the end of the test. Go forward, reverse, select an exact event or play a short interval around a reading. A short replay covers 12% of the trace at quarter speed and stops. At either end the interval shifts inward. Reduced-motion users can inspect static readings without starting playback.

A field note belongs to the individual review. Writing one pins the current physical instant. Scrubbing leaves the note in place until the learner moves it. The normal notebook and archive carry a `note:project-replay-<runId>` entry containing the text and time link. Opening it recreates the model and its exact time without changing the graded snapshot. No frame images, audio or separate media files are stored.

| Route suffix after `?run=<id>` | Destination |
|---|---|
| `&at=decision#project-replay` | Focus the decisive frame on the selected review. |
| `&at=0.63#project-replay` | Reopen a note at 63% of the trace. The clock reads seconds, milliseconds or minutes for the actual experiment. |
| `&compare=first#project-comparison` | Compare the earliest valid submission for this project to the selected run. Time orders the records. Stable IDs break ties. |
| `&compare=<originalId>#project-comparison` | Compare with a specific earlier design from the same project, including the original chosen for a revision. |

For a changed brief the middle column reruns the baseline controls under the current conditions. Comparing the first and middle columns holds settings fixed. Comparing the middle and last holds conditions fixed. The two side-by-side reasoning records keep their own four-point scores. Only the original chosen for revision contributes the first four points of a combined score.

Wrong answers get prompts tied to the selected explanation or a numerical value in equivalent units. For instance, a 1,800 W rover answer matches mechanical output. The follow-up asks about losses before showing the input-power calculation. A value alone cannot identify a learner’s thought process. Unknown errors get a discriminating question. Each design review offers an additional ungraded test of an assumption.

## A · Save the rover

A pin and roller support 3 m of prismatic steel. The stationary 50 kg trolley transmits its weight plus the force in a single vertical line. The 150 kg prop accelerates upward. The first take uses `a(t)=2t`, `v(t)=t²` from rest over one second in SI units. This transient defines a family of quasi-static loads. The second take has constant speed 1 m/s. This exercise uses gravity 10 m/s², modulus 200 GPa, density 7,800 kg/m³ and drive efficiency 0.8. Distributed rail weight is separate from the point load.

The shared simply supported point-load solution supplies the concentrated contribution. Superposition adds `wL²/8` and `5wL⁴/(384EI)` for the distributed load. See the [University of Illinois beam deflection tables](https://courses.grainger.illinois.edu/tam251/fa2017/BeamDeflectionTables.pdf). Support forces are positive upward. Loads and sag are positive downward. Stress is the extreme-fiber magnitude. Limit crossings are solved analytically because the loads vary linearly with time. The replay distinguishes alignment and stress limits from actual failure.

| Cut in mm | Mass in kg | Peak MPa | Peak mm | First brief |
|---|---:|---:|---:|---|
| 20 × 140 | 65.52 | 30.164 | 1.666 | Stress above 30 MPa |
| 35 × 110 | 90.09 | 29.226 | 2.074 | Sag above 2.00 mm |
| 40 × 120 | 112.32 | 22.356 | 1.466 | Feasible with more mass |
| 30 × 120 | 84.24 | 28.346 | 1.840 | Lightest feasible |

The original winner has line tension 1,800 N, point load 2,300 N, drive input 2.25 kW, distributed weight 280.8 N/m, each support reaction 1,571.2 N and peak moment 2,040.9 N·m. At constant speed, 20 × 140 mm becomes feasible and wins. The drive now needs 1.875 kW. The model excludes rope transients, joints, local contact, lateral instability, shear deformation and fatigue. The limits are exercise criteria with no lifting certification significance.

The 35 × 110 mm cut reaches exactly 2.00 mm sag at about 0.658434 s. The 20 × 140 mm cut reaches exactly 30 MPa at about 0.952444 s. Both cutoffs are inclusive. A separate replay event advances 0.010 s past each crossing. The stress and sag reserves convert the remaining margin in each channel to additional line pull in newtons. The checks invert both beam equations separately with the distributed load held fixed.

## B · Fix the ghost print

The simulated calibration starts 0.4 mm from equilibrium with zero velocity. A 0.20 kg head at 80 kN/m and damping ratio 0.02 produces 241 release samples 0.5 ms apart. Fit the natural frequency and damping independently. The calibration remains fixed across redesigns. The RMS threshold is 0.008 mm. Natural frequency is 100.658 Hz, damped ringing is 100.638 Hz, the displacement resonance of the unfiltered sinusoidally forced mode is 100.618 Hz and the decay rate is 12.649 s⁻¹. Doubling mass at fixed stiffness divides the natural frequency by √2. See [OpenStax on damped oscillations](https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations).

**Two readings of a crest.** The release table samples the fitted response at each simulated crest time. A late crest can look too short at that instant. The calibration control compares matching crest numbers at their own times so a timing drift cannot masquerade as faster decay. For two positive crests N cycles apart, use `δ = ln(X₀/Xₙ)/N`, `ζ = δ/√(4π² + δ²)`, `f_d = N/Δt` and `f_n = f_d/√(1 − ζ²)`. Here Δt is in seconds. Crest 8 arrives at 79.4926 ms and reaches 0.14634 mm. Inferring damping from those rounded readings gives 2.00004%. The fit still checks the full record. The selected crest is an observation and leaves the saved design untouched. See [Michigan State’s vibration laboratory manual, section 1.2](https://www.egr.msu.edu/classes/me451/me451_labs/Fall_2015/ME451_MANUAL.pdf#page=11).

**Separate force test.** The selected head’s natural frequency, free ringing rate, force peak and decay rate appear once the release fit meets its limit. The direct test applies a sinusoid of 1 N amplitude with the command filter bypassed. The displacement amplitude in metres is `1/√((k − mω²)² + (cω)²)`, with `c = 2ζ√(km)`. It peaks at `f_n√(1 − 2ζ²)` for this lightly damped mode. Comparing the force table at the same mass and stiffness before and after a split isolates the origin of the improvement. A split can cancel commanded vibration while the response to an external force remains unchanged. See [Texas Tech’s harmonic force response](https://www.myweb.ttu.edu/shan/harmonic1.html).

The raised stroke of an F is sampled across the edge at 100 mm/s. The full table gives travel, nominal height, computed tool position, signed error and the matching unshaped error. The cutter view enlarges height by a factor of two. A dashed line follows the intended face. The solid edge follows the tool response. The model uses instantaneous ideal step commands and preserves a fixed damping ratio through damper adjustment. It ignores finite acceleration, material recovery and contact dynamics. The [NASA input shaping record](https://ntrs.nasa.gov/citations/19950024365) motivates canceling residual vibration with delayed commands.

At a command spacing of half a damped period, the second step cancels the surviving first motion if its weight relative to the first is `exp(−αd)`. The residual is the envelope magnitude at the last command. The settling time includes the entire command duration and the remaining time for that bound to fall to 0.020 mm. The initial 0.400 mm step alone takes about 237 ms to settle. A weighted pair at 4.97 ms yields about 0.0002 mm residual and settles by the final command. A lighter, stiffer design at 0.180 kg and 110 kN/m works with 4.02 ms spacing.

The changed brief adds 0.120 kg and subtracts a delayed copy of the full response after 13 ms. The complex residual from the first transition is carried through the second. The old 4.97 ms setting exceeds the residual limit. A 0.200 kg head, 100 kN/m and 5.62 ms spacing work. A 0.180 kg head, 110 kN/m and 5.19 ms spacing also work.

**Where the mark was made.** The extra face inspection spans 6 ms to the instant before the 13 ms return, corresponding to 0.600–1.300 mm of travel. Its first boundary is the deadline for the leading edge. A late split cannot shorten the inspection window. At 13 ms the tool height is continuous. The target falls from 0.400 mm to zero, so the signed error jumps upward by 0.400 mm. The replay shows both one-sided errors there. Only the final envelope enters the residual grade.

For the largest absolute face error, evaluate both endpoints and the split if it occurs in the interval. Check every zero of velocity between these points. Before the split these occur when `ω_d t = nπ`. After the split let `u = A exp(−αd)`, `x = B + u cos(ω_d d)`, `y = u sin(ω_d d)` and `θ = ω_d(t − d)`. Velocity is proportional to `x sin θ + y cos θ`. The stationary times satisfy `θ + atan2(y, x) = nπ`. At the right endpoint use the rising response alone. For equal magnitudes choose the earliest point. Only cancellation at the floating-point precision of the step amplitude is suppressed. The inspection is independent of the replay and table sampling intervals.

| Equal steps on a 0.150 kg head with the 0.120 kg adapter | 74 kN/m support | 63 kN/m support |
| --- | ---: | ---: |
| Step spacing | 6.00 ms | 5.79 ms |
| Largest signed deviation by magnitude | −0.012182 mm | +0.065177 mm |
| Time and position of that deviation | 6.0000 ms at 0.60000 mm | 9.7292 ms at 0.97292 mm |
| Residual envelope after the return | 0.006066 mm | 0.007998 mm |

Both designs clear the 0.008 mm final envelope limit and earn full design credit. On the softer support the last face sample at 12.5 ms shows only 0.015865 mm of excess height. The return cancels much of the earlier motion. The ridge remains on the simulated surface. Select **Largest face error** to inspect its location directly.

The concentric mounting joint has 12 kN preload and fraction 0.25. At 8 kN separation, the bolt carries 14 kN and the members retain 6 kN clamp. At 16 kN external load the contact opens. Beyond that the bolt carries the full external load and clamp stays zero. The revised service load is 14 kN. The independent probe is ungraded and does not alter the nominal toolhead model. See [NASA on preloaded joints](https://ntrs.nasa.gov/citations/19930003224).

Grading checks the decay envelope directly at the settling deadline, provided the last command has already arrived. An independent test uses a phase-shifted sine for the release fit, half-angle identities for the residual and logarithmic inversion for settling time. It recovers each active limit and tests inputs at equality and 10⁻⁷ Hz or ms to either side. For example, the original 0.200 kg head at 80 kN/m reaches the 0.008 mm residual limit at about 5.033617 ms spacing on the late side of its tuned pair. A slightly later command can fail even when both readings round to 0.008000 mm.

Run `node --import tsx --test tests/projects/print-*.test.ts` for crest reconstruction, direct force response, exact edge behavior and score preservation. The independent simulation integrates the mass, damper and spring at 1 µs intervals across 117 combinations of mass, stiffness, command and spacing. A second check brackets the velocity zeros numerically for every passing split on the revised slider grid. At a fixed passing calibration, 16,265 settings clear the declared requirements. Of those, 6,995 have a face error above 20 µm somewhere in the inspection window. Sampling only at 12.5 ms detects 28. The 20 µm comparison illustrates sampling loss and adds no new acceptance criterion. Counts describe this grid of settings, without implying a probability of failure.

The optional `node --import tsx tests/projects/printer.ts` checks the local keyboard journey and verifies changes to the polite live region after deliberate event jumps, including silence while paused or playing. Use the browser settings under Reproduction. These tests inspect DOM behavior. They do not measure speech output from a screen reader or qualify a real printer.

## C · Keep the camera cool

The original test uses 24 W in 35 °C air. Poor contact gives 0.70 K/W instead of 0.20 K/W and leaves full-speed airflow unchanged. In the revised test a different unit uses 22 W in a 40 °C room. An obstructed inlet changes its system coefficient from 350,000 to 1,500,000 Pa·s²/m⁶. Healthy and as-found readings are simulated under matched conditions. A single service choice restores only the associated parameter.

For speed fraction s and flow Q in m³/s, pressure in Pa follows `60s² − 250000Q²` and system loss is `bQ²`. The shared bounded intersection solver only admits a nonnegative flow. Fan electrical power is pressure times flow divided by 0.35. See [AMCA on fan curves](https://www.amca.org/educate/articles-and-technical-papers/amca-inmotion-articles/straightening-out-fan-curves.html) and [fan laws](https://www.amca.org/assets/resources/public/pdf/Publications/ansi-amca-99-25-standards-handbook.pdf#page=43). The exercise parameters are synthetic. The external coefficient in W/(m²·K) is `4.5 + 17.5√(Q/0.010)` for 0–10 L/s. A stopped fan retains natural convection. The effective area is 0.10 m².

A 160 J/K camera and 320 J/K sink both start at room temperature. Heat crosses the interface and exits through the sink. The exact solution combines two decaying modes from the linear energy balances. The smaller decay rate uses the product of the roots divided by the larger to avoid subtractive cancellation. The replay evaluates temperature rises with `expm1`. See [MIT thermal modeling and heat sinking](https://ocw.mit.edu/courses/6-622-power-electronics-spring-2023/mit6_622_s23_lec16_hand.pdf#page=5). The steady module temperature is `Tₐ + P(R + 1/hA)`. A separate 60 s single-node cooldown from 80 °C toward 20 °C reaches 42.07 °C after one time constant.

Each brief tests every combination of three service choices and 21 available fan speeds. In the original, reseating at 45% gives 54.58 °C on 0.091125 W. At 40% the module reaches 55.22 °C. In the revision, clearing the inlet at 90% gives 54.83 °C on 0.729 W. At 85% it reaches 55.06 °C. Unmodified units fail even at full speed. Independent ungraded tests isolate zero input, fan off and a 5 K ambient change.

## Sensitivity checks

Each original and revised brief has a separate, ungraded table. The assumed ranges are teaching cases, with no claim about the frequency or probability of production errors. Bounds round outward. Grades continue to use unrounded predictions under the nominal brief.

- **Rover.** Vary the prop mass by ±2 kg and acceleration at the design instant by ±0.10 m/s². Both variables increase tension over the allowed interval. The smallest and largest corners bound stress and deflection for every combination. The winning sections still meet the fictional limits.
- **Print.** Vary step spacing by a common ±0.05 ms and hold the command weights and inter-edge gap fixed. Write λ = −α + iωd. The changing part of the complex residual is proportional to A exp(λd), whose derivative has magnitude Aωₙ exp(−αd). The shortest spacing bounds the derivative. Multiply by the spacing error, the step response factor Hωₙ/ωd and, for two edges, the phase factor |exp(λg) − 1|. Adding and subtracting that change bounds the residual magnitude, with zero as the floor. Combine the greatest residual with the latest final command for an upper settling bound. The separate preload range of ±5% leaves at least 5.4 kN of clamp on the original mount and 0.9 kN on the revised one.
- **Camera.** Allow ±0.5 W input, ±0.5 K ambient and ±0.02 K/W contact resistance at fixed airflow. Each increase raises steady module temperature. For the original service, 55% is the first fan setting covering every combination. In the revision, even full speed leaves the highest temperature about 0.68 K above the target. Meeting this wider condition would require a change beyond the allowed controls.

For a submitted print the upper bound can initially cross a limit even if the settings work. Exact nominal and endpoint tests can show a counterexample. Otherwise, the calculation applies the derivative bound to each of 4, 16 and then 64 equal subintervals as needed. An interval is covered only if the bound fits throughout. Remaining ambiguity is reported as inconclusive. With the adapter, a 0.150 kg head, 76 kN/m and two equal steps 5.92 ms apart, sixteen subintervals bound the residual by 0.007752 mm. The 74 kN/m example instead fails the wider test because delaying its second step by 0.05 ms takes the command beyond 19 ms.

For a submitted cooling design the warm case also solves for the largest nominal heat input under the stated variations. Subtract the warmest ambient from 55 °C, divide by the largest total thermal resistance and deduct the extra 0.5 W. At full fan power after repair in the revised case, the nominal allowance rounds down to 20.995 W. The required 22 W lies outside that wider limit.

The interval suite independently computes the rail in N and mm, checks signed step responses a quarter period apart over 8,856 timing iterations including single-step controls, and checks every cooling service and speed over a grid of 27 combinations. It also rejects missing settings, out-of-range playback fractions and invalid selector indices.

## Reproduction

Run `node --import tsx --test tests/projects/*.test.ts` and `npm run typecheck`. The physics suite compares beam sag against independent virtual-work integration, the residual amplitude against two quadrature samples, the fan solver against the analytic intersection, and the thermal solution against converging numerical integration and independent energy balances. The review suite verifies equivalent units, score components, equation syntax, allowed controls, table lengths, invalid archives and round trips.

With a local server at `http://127.0.0.1:5274`, run `node --import tsx tests/projects/browser.ts`. The optional `MM_TEST_URL` changes the loopback server and `MM_BROWSER_CHANNEL` accepts `chromium`, `webkit`, `firefox` or an installed Chromium channel. The default is `chrome`. Set `PLAYWRIGHT_BROWSERS_PATH` to the directory containing the installed Playwright engines if needed. Set `MM_PROJECT_AXE=1` for automated WCAG checks on both drafts and worked reviews. The script uses an isolated profile and blocks nonlocal browser requests. It exercises both briefs for every project, draft refresh, replay, comparisons, portfolio deep links and the missing-review state.

The separate `node --import tsx tests/projects/recovery.ts` run exercises recovery by keyboard in a temporary local profile. It visits the rail first, tests a wrong unit and an incorrect calculation, submits an infeasible design, opens feedback, pins and replays a note, then submits another design and revises it. It checks supported retries, alternative solutions, the first and linked-original comparisons, focus targets, restored drafts and screen widths from 320 to 1440 px. `MM_PROJECT_IDS=rover,ghost` runs a subset. `MM_PROJECT_AXE=1` checks additional review, annotation and comparison states. Automated browser and accessibility checks do not establish hardware or human usability.

Run `node --import tsx tests/projects/continuity.ts` to test guest records in two temporary browser contexts. One profile edits each project from two tabs, saves a review, annotates a failed frame and starts another draft. A second empty profile cannot read the same review link until it imports the first profile’s synthetic export. Importing the same file again changes zero records. A second export is compared with the original project, review and note records, including revision IDs and timestamps. The test also checks the dark theme, larger text and left-side controls. It uses the local guest workflow. Signed-in synchronization requires separate verification.

## When the final vibration and the face disagree

On the revised printer, use a 0.150 kg head, the 0.120 kg adapter and equal steps 6.00 ms apart. Lowering support stiffness from 74 to 63 kN/m reduces the final vibration envelope from about 0.006066 to 0.005740 mm. The largest error on the deposited face grows from 0.012182 to 0.046757 mm. A decision based only on the final reading rewards the worse surface. The revised comparison reports the first envelope, the largest face error and its tool height. The wide stroke has no return face to inspect.

At a hard cutoff, the report increases display precision when the usual decimal format would turn a small miss into apparent equality. The verdict always uses the unrounded calculation. A related check distinguishes positive clamp, the onset of opening and a fully separated joint. The [project tests](../tests/projects) include an independent time integration for the print example and samples just to either side of the limits.

## Independent checks of the design reviews

On 31 December 2026 a second calculation covered all four rail cuts under both accelerations, 312 printer settings and all 126 cooling combinations across the two briefs. The rail calculation compared 808 frames, including the instant of each limit crossing. The thermal calculation checked 3,906 transient samples. The printer controls admit intermediate values, so this was a sample of the design space. All six briefs had a feasible design.

The [tests of the explanations](../tests/projects/clarity.test.ts) include an exactly timed split. The tool can be at rest before the return. The explanation asks which prediction also works when it is still ringing. If the fan is off and the joint has been reseated, check the actual contact resistance and airflow before attributing a change in module temperature to a fault. Under those settings the warmer studio and the lower heat load together raise the steady reading by only 0.156 °C.

The [fit check](../tests/projects/print-fit.test.ts) uses 100.5 Hz and 1.91% damping. The RMS error of 0.008002193 mm would round to 0.00800 mm. The display says “just over 0.008” and the fit still needs work. The review also exercised 55 equivalent unit entries, 19 wrong quantities, 12 inclusive endpoints, 12 readings just beyond them and 120 combinations of the rubric. All results here came from simulated problems.
