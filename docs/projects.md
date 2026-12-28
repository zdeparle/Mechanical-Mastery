# The three film-crew design reviews

The directory lives at `/projects`. The three working reviews live at `/projects/rover`, `/projects/ghost` and `/projects/cooling`. Each page publishes the brief, available changes, assumptions, equations, sources and limits. All numbers are simulated. The authoring notes below include the solutions that the interface withholds until submission.

## Shared contract

Each case has a pure `run(values)` returning full-precision design checks, summary metrics, a time-indexed trace, annotated tables and a short independent check. Units enter and leave at the declared boundaries. Sliders, numeric fields, selectors, transport controls and event jumps work without a drag gesture. Pausing the replay does not move the grading instant. The screen shows current and baseline values for the same physical time, preserving the conditions of the previous run. Opening a submitted link leaves the current draft alone. Editing a copy or starting another brief explicitly replaces the working draft.

The shelf stores `portfolio:<id>` records through the shared vault. `project:<project>` holds the editable draft. A link with `?run=<id>` validates the edition, route, control limits, answer types and original decision before recomputing the review. The current edition is `studio-1`. A later change to the governing model or scoring should retain this solver for old records and select the appropriate edition on restore. Existing code rejects unknown editions. Submission records contain no reference answer text. The solution is concealed in the learner interface until the learner requests it after a submission. These practice reviews are client-side and unsuitable for secure examination.

Each original review offers four points. The selected physical explanation and a quantity checked in compatible units earn one each. Any feasible solution earns the full design point when there is no secondary objective. For an optimization, feasibility earns half and matching the minimum earns the remaining half. The fourth point is explicitly self-assessed against a criterion after writing a comparison. No text classifier is used. The revised review preserves the linked original result. Each of the four new checks contributes one quarter of the fifth point. Shelf status describes whether the design met its requirements, including an objective where applicable. Opening worked comparisons marks subsequent attempts on the same brief as supported. These records do not claim independent course mastery.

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

## B · Fix the ghost print

The simulated calibration starts 0.4 mm from equilibrium with zero velocity. A 0.20 kg head at 80 kN/m and damping ratio 0.02 produces 241 release samples 0.5 ms apart. Fit the natural frequency and damping independently. The calibration remains fixed across redesigns. The RMS threshold is 0.008 mm. Natural frequency is 100.658 Hz, damped ringing is 100.638 Hz, the displacement resonance of the unfiltered sinusoidally forced mode is 100.618 Hz and the decay rate is 12.649 s⁻¹. Doubling mass at fixed stiffness divides the natural frequency by √2. See [OpenStax on damped oscillations](https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations).

The raised stroke of an F is sampled across the edge at 100 mm/s. The full table gives travel, nominal height, computed tool position, signed error and the matching unshaped error. The user paused visualization production, so a separate embossed-letter rendering remains deferred. The model uses instantaneous ideal step commands and preserves a fixed damping ratio through damper adjustment. It ignores finite acceleration, material recovery and contact dynamics. The [NASA input shaping record](https://ntrs.nasa.gov/citations/19950024365) motivates canceling residual vibration with delayed commands.

At a command spacing of half a damped period, the second step cancels the surviving first motion if its weight relative to the first is `exp(−αd)`. The residual is the envelope magnitude at the last command. The settling time includes the entire command duration and the remaining time for that bound to fall to 0.020 mm. The initial 0.400 mm step alone takes about 237 ms to settle. A weighted pair at 4.97 ms yields about 0.0002 mm residual and settles by the final command. A lighter, stiffer design at 0.180 kg and 110 kN/m works with 4.02 ms spacing.

The changed brief adds 0.120 kg and subtracts a delayed copy of the full response after 13 ms. The complex residual from the first transition is carried through the second. The old 4.97 ms setting exceeds the residual limit. A 0.200 kg head, 100 kN/m and 5.62 ms spacing work. A 0.180 kg head, 110 kN/m and 5.19 ms spacing also work.

The concentric mounting joint has 12 kN preload and fraction 0.25. At 8 kN separation, the bolt carries 14 kN and the members retain 6 kN clamp. At 16 kN external load the contact opens. Beyond that the bolt carries the full external load and clamp stays zero. The revised service load is 14 kN. The independent probe is ungraded and does not alter the nominal toolhead model. See [NASA on preloaded joints](https://ntrs.nasa.gov/citations/19930003224).

Grading checks the decay envelope directly at the settling deadline, provided the last command has already arrived. An independent test uses a phase-shifted sine for the release fit, half-angle identities for the residual and logarithmic inversion for settling time. It recovers each active limit and tests inputs at equality and 10⁻⁷ Hz or ms to either side. For example, the original 0.200 kg head at 80 kN/m reaches the 0.008 mm residual limit at about 5.033617 ms spacing on the late side of its tuned pair. A slightly later command can fail even when both readings round to 0.00800 mm.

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

The interval suite independently computes the rail in N and mm, checks signed step responses a quarter period apart over 8,856 timing iterations including single-step controls, and checks every cooling service and speed over a grid of 27 combinations. It also rejects missing settings, out-of-range playback fractions and invalid selector indices.

## Reproduction

Run `node --import tsx --test tests/projects/*.test.ts` and `npm run typecheck`. The physics suite compares beam sag against independent virtual-work integration, the residual amplitude against two quadrature samples, the fan solver against the analytic intersection, and the thermal solution against converging numerical integration and independent energy balances. The review suite verifies equivalent units, score components, equation syntax, allowed controls, table lengths, invalid archives and round trips.

With a local server at `http://127.0.0.1:5274`, run `node --import tsx tests/projects/browser.ts`. The optional `MM_TEST_URL` changes the loopback server and `MM_BROWSER_CHANNEL` accepts `chromium`, `webkit`, `firefox` or an installed Chromium channel. The default is `chrome`. Set `PLAYWRIGHT_BROWSERS_PATH` to the directory containing the installed Playwright engines if needed. Set `MM_PROJECT_AXE=1` for automated WCAG checks on both drafts and worked reviews. The script uses an isolated profile and blocks nonlocal browser requests. It exercises both briefs for every project, draft refresh, replay, comparisons, portfolio deep links and the missing-review state.
