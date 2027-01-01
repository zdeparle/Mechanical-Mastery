# Workshop instruments

Each of the 48 lesson IDs resolves through `loadRig` to a pure solver, unit-labelled controls, presets, signed quantities, plot samples, a text description, feedback, references and a statement of model limits. Every fourth lesson has two design briefs with independent feasibility checks, example answers and a written review. The [integrative projects](projects.md) reuse the same force, beam, vibration, thermal and operating-point models.

## Handling a measurement

A typed setting can lie between slider marks. Press Enter to apply a valid edit or Escape to return to the current reading. When the entry is outside the instrument’s range, the live model holds the last usable setting. A reset or preset cancels the unfinished change. The [keyboard checks](../tests/browser/workshop-access.spec.ts) include a rejected entry, a reset, a reversal of motion and a return from an enlarged view.

**Enlarge** opens a separate, pannable sheet. Use the pan buttons, the arrow keys or a touch gesture. **Fit drawing** restores a view of the whole instrument. Closing the sheet returns to the opener. On a narrow screen the expanded drawing uses at least 720 pixels of drawing space.

A local check at 320 pixels with large text and reduced motion covered 48 labs, 156 presets and 157 trials. All 202 invalid numerical entries retained focus and remained in view. The comparison included 199 settings between marks. These are browser measurements with synthetic input.

## Reading two values at the same position

Open **Shear across the load** in the first bending experiment. The top and bottom ends at the load are hollow. Select the lower one and press the left arrow on **Sample**. At 0.50 m, the reading changes from −50 N to 50 N. The two limits describe neighboring cuts. Joining them would suggest intermediate shear values at a point force. Take the carriage weight to zero and the jump disappears.

Try the same comparison at the seam in the cooling experiment. With 20 W passing through 0.50 K/W, the two faces are 10 K apart. Both are defined, so both ends are solid. Decreasing the contact resistance to zero brings them together. A vertical leg of a sealed cycle has a different meaning again. It records a succession of states at fixed volume, and it stays connected.

In [the sampling control](../src/ui/SampleGraph.tsx), a ring marks the chosen reading. When available, a dashed guide follows the live instrument between samples. A shutter window can have three readings while its position trace has 81. The two sliders are independent. In the pump experiment, following the crossing selects the solver’s operating point. A tap on a different row releases that selection without moving the live run.

[Layout checks](../tests/rigs/trace-layout.test.ts) include presets, control limits, three run positions and two graph widths. [Browser checks](../tests/browser/trace-graph.spec.ts) exercise both sides of a change, touch and keyboard sampling, narrow screens, high contrast and a one-millisecond camera interval. A separate local audit exercised 1,069 settings, 12,828 solves and 2,774,528 samples across the 48 experiments. It checked the computed traces, their domains and markings. It does not establish the accuracy of a physical instrument.

## Contract and scope

A playback fraction of 0–1 maps to physical time or to a quasi-static sweep as specified on the model card. A five-second replay can therefore represent a different physical duration. All calculations use raw numbers through grading. Display precision is a separate decision. The entry boundary checks every declared range, selector and discrete count. A missing field uses its authored default. A supplied invalid value raises a range error. Every trace and table is simulated. None claims independent experimental validation.

The comparison keeps the saved controls and evaluates each setup at the same replay fraction. Different move durations consequently represent different physical times. The user can inspect both time readings, rewind, pause, jump to an instant and enter numeric settings without a drag gesture. The pressure and temperature models distinguish signed exchanges from displayed magnitudes. Column mode amplitude and exaggerated deflection remain schematic.

Each of the 48 experiments offers a picture of the machine, a diagram and a readings-only view. A change of view keeps the current settings, playback instant and comparison. Try the same switch on a narrow phone. Check the full range of viewing angles, particularly the enclosure wall near 45° in 11-03. Night shoot also has a dedicated [camera studio](../src/views) and a [narrated demonstration](films.md).

The drawings and computational routines in `src/rigs/` are original work. The figures contain no copied product imagery or externally hosted assets. The links in the learner-facing model cards identify the textbook or lecture source for each underlying relationship. The authored fictional cases, limits and fixture readings are teaching data.

## Verification

With Node 24, run `node --import tsx --test tests/rigs/*.test.ts`. The shared registry checks all 48 domains, presets, comparison drawing paths, KaTeX formulas, plot values and design briefs. The specialized suites test free-body closure, dimensional conversion, energy balances, threshold behavior, solver convergence and analytic limiting cases. Separate tests cover the projects and worked study guides. Passing a software check does not qualify a physical design.

The alternate-design checks in `tests/rigs/contracts.test.ts` exercise all 24 chapter briefs. Each case compares the numerical reference with a second feasible design, a missed constraint and a changed fixed input. The suite also rejects answers carried over from the other brief and compares every tradeoff paragraph with a computed quantity. Additional checks include a ±10 mm endpoint whose rounded display hides a miss, and equal slide and lift thresholds.

The grid suite covers all 219 controls. It checks that every preset, endpoint and reference design is reachable with the authored increments. The plot suite covers 1,986 endpoint and selector combinations at three playback positions, with 10,560 plots checked for finite points and valid cursors. A separate 96 seeded trials per instrument cover interior inputs.

The transition tests cover 8,132 exact cases from the control grids, counted with rational arithmetic. Those include 509 stops in the motor command, 4,045 brake releases, 3,471 closures of the tie slot and 107 joint openings. The test suite also probes inputs immediately to either side. A signed floating-point difference uses the scale of its operands to remove only cancellation noise at these transitions. At the slot, B carries zero and the next increment splits between A and B. At opening, clamp vanishes and bolt force equals the applied pull.

The design boundary suite independently solves active limits under both briefs. In the shaft test, for instance, it recovers a lower diameter from twist and an upper diameter from mass. For the pump it uses the analytic crossing, then scales flow with speed and power with speed cubed. For the printer it uses the half-angle identity for two damped inputs. Each decision tests the boundary and two inputs displaced by 10⁻⁷ in the control’s displayed units. The stage requires positive reserve, so an exact onset fails. Other tested boundaries are inclusive.

In 12-04 the selected coefficient and the allowed spread in manufactured parts define the graded range. A separate sensitivity check solves for every nominal coefficient consistent with the simulated fixture. The lower endpoint is about 77.252139 µm/(m·K). For entries to three decimal places, round inward to 77.253 through 83.543 µm/(m·K). The [operating checks](../tests/rigs/operating-conditions.test.ts) test both settings and the neighboring values outside the interval. Applying the same ±3 µm/(m·K) production variation to the unrounded interval reduces the 39.90 mm design’s minimum clearance from 0.104210 to 0.098573 mm. Reducing the CAD width to 39.89 mm gives a minimum of 0.108557 mm. Tests expand both physical widths independently at every whole degree over each service range and compare every corner of the uncertainty box.

The first control in each compact lesson changes a displayed measurement. Explain exposes the curve samples. Both support positions in 06-03 are valid point-load cases. At either support the loaded end carries 100 N, the opposite reaction is zero and sag vanishes. A separate check still calls for an actual midspan capture. The local command `node --import tsx tests/rigs/handoff.ts` tests direct and saved transitions for both endpoints. It uses the same local browser settings as the [project checks](projects.md).

There are 65 distinct reference destinations across the 48 instruments. The source pass replaced unavailable pump, vibration and thermal links with open course notes or primary NASA records and checked the topic of each replacement. The sources support the governing relationships. All exercise-specific component values and acceptance limits are simulated.

The opt-in browser command `node --import tsx tests/rigs/workshop.ts` visits the full workshop in a temporary local profile. It sets all controls, compares rendered values to the live model, opens sample tables and source notes, then follows the Explain link back to the same state. It also checks a saved replay in each chapter, both scored designs, an infeasible attempt, the changed header after reload and isolation from the original lab. Set `MM_RIG_IDS=01-01,06-03,11-04` to run a subset. The command produces no screenshots.

The optional command `node --import tsx tests/rigs/sheet.ts 01 1 > /tmp/rigs.png` creates a review sheet. Arguments are chapter, playback fraction, preset index or `default`, `min`, `max`, `answer`, `alternate`, then panel width in pixels. Save image review for the next visual production pass.

## Technical and editorial review log

These are the specific distinctions or corrections made in the instruments. The scripts, lesson prose and questions have separate review records. No independent human review is implied.

| Skill | What was checked or clarified | Check case |
|---|---|---|
| 01-01 | Separate raw encoder distance from its mislabeled panel channel. The unit switch leaves the belt motion unchanged. | 1,800 mm is 1.8 m. |
| 01-02 | Keep vector components signed, including westward motion. A zero east channel can coexist with finite speed. | North and south both make the east component zero. |
| 01-03 | Integrate the return with opposite position sign and positive path length. Define the instantaneous reversal convention. | The default return ends at 2 m after 4 m of travel. |
| 01-04 | Start gravity at gate release and stop at first plane crossing. Separate catch alignment from sensor correctness. | The 1.22625 m drop lasts 0.5 s. The signed channel is required. |
| 02-01 | Keep the observation window fixed while the cursor moves. Shifting the entire tape cancels in the average. | Moving the datum by 3 m preserves the 0.5 m/s average. |
| 02-02 | Show both one-sided acceleration limits at a velocity corner and identify where acceleration has no unique value. | Reducing the left frame interval to 1 ms gives 0.7996 m/s at the join. |
| 02-03 | Split integration exactly where a velocity ramp changes sign. Keep unsigned wheel travel separate from net translation. | 1.2 m displacement and 1.7333 m distance on the nominal trace. |
| 02-04 | Enforce both the largest absolute speed and the steepest ramp. Compare the area target with the exact reachable envelope. | A trace can hit 2 m while exceeding both motor limits. |
| 03-01 | A mount force belongs only on a boundary that cuts the mount. Check the action pair after separating the bodies. | The combined 12 kg body retains the same acceleration. |
| 03-02 | Release the brake at rest and hold the stopped position. Extrapolating the deceleration would reverse the cart. | At 2 m/s, nominal stopping time and distance are both ⅔ in their respective SI units. |
| 03-03 | Distinguish total energy from instantaneous absorption power. Check the time integral and the work over the stroke. | The nominal brake absorbs 24 J and peaks at 60 W. |
| 03-04 | Compare the full force history against stroke and peak limits. Check both endpoint forces on the revised brief. | A half sine can fit where an equal-impulse triangular peak fails. |
| 04-01 | Use either a perpendicular arm or a perpendicular force component once. Add the couple separately with its sign. | At 0.30 m, 100 N and 30°, the pull contributes +15 N·m. |
| 04-02 | Permit a downward reaction only at an anchored pin. Explain why adding a third unknown support needs deformation information. | A load beyond the roller reverses the pin reaction. |
| 04-03 | Preserve signed member forces and verify each joint. Vertical reaction and axial bar force answer different questions. | A 600 N roof load can put over 670 N compression in each rafter. |
| 04-04 | End static equilibrium at the first loss of friction capacity or contact. Include a simultaneous threshold. | At the equal-limits preset the two thresholds are both 320 N. |
| 05-01 | Use the original area and gauge length for the two independent tensile channels. No material law is inferred from one reading. | 0.12 mm on 100 mm gives 1,200 microstrain. |
| 05-02 | Prescribe strain through a perfectly plastic plateau. Unload at the elastic slope and report the residual separately. | A 0.25% peak leaves 0.125% after the nominal unload. |
| 05-03 | State the guided-plate compatibility condition. Do not assign tension to the slack tie before engagement. | Rod B engages at 1.6 kN in the nominal setup. |
| 05-04 | Check mass, twist and shear independently and interpret bore as a percentage of outside diameter. | The solid 20 mm shaft passes shear but lags by 3.6476°. |
| 06-01 | Treat the carriage as one load resultant. Report the right-hand cut value at the point force. | Midspan shear changes by 100 N while moment stays at 25 N·m. |
| 06-02 | Weight each part by its area and keep its centroidal contribution in the parallel-axis calculation. | Equal 200 mm² parts place the neutral axis 38.75 mm from the base. |
| 06-03 | Separate camera sag at its own station from maximum sag along the deflected rail. Rotation changes depth while reversing ends does not. | Center sag changes from 3.125 to 0.1953125 mm, with 50 N at either support. |
| 06-04 | Check both principal bending axes and effective length. Label a buckling mode as a shape with arbitrary amplitude. | The same 10 × 40 section keeps its weak-axis limit after rotation. |
| 07-01 | Integrate signed angle under a changing speed and use pitch radius once. Retain reversals. | The nominal 1.5625 turns give 98.175 mm belt motion. |
| 07-02 | Reflect translating mass as inertia at the motor. Include the rotor in the same kinetic-energy balance. | Linear acceleration peaks at 10 mm for the nominal inertias. |
| 07-03 | Fit a fixed simulated release and separate free frequency, damped period and exponential decay. | Doubling mass at fixed stiffness divides natural frequency by √2. |
| 07-04 | Evaluate the harmonic drive and the isolated corner step independently. Include the delayed copy in command duration. | At 4.97 ms spacing the baseline design has about 0.00021 mm residual. |
| 08-01 | Preserve the tooth ratio through an idler and account for one extra mesh loss and reversal. | The original output is −400 rpm with 96% efficiency. |
| 08-02 | Invert both nut-factor extrema before labeling low and high preload. Treat the spread as bounds. | A 12 kN nominal preload spans 10 to 15 kN at ±20%. |
| 08-03 | Stop the two-spring equation at zero clamp. Beyond that point the bolt carries the full pull. | An 8 kN pull gives 14 kN bolt tension and 6 kN clamp. Opening is at 16 kN. |
| 08-04 | Search each contact transition within the preload interval. The highest cyclic index and largest peak can occur at different tightenings. | A dense independent preload sweep agrees with the endpoint and breakpoint test. |
| 09-01 | Keep absolute pressure in the gas law and label the gauge reference. A regulated cylinder can exchange mass. | Doubling volume at constant temperature doubles regulated inventory. |
| 09-02 | Share one initial state among three paths and give work by the gas a positive sign. | The isothermal doubling gives 86.447 J of work with zero stored-energy change. |
| 09-03 | Use identical endpoints for the two path orders. The change in heat equals the difference in work. | Both orders give a 155.896 J internal-energy change. |
| 09-04 | Separate heat crossing the gas boundary from the external burner load. Account for regenerated heat once. | The nominal gas loop closes with 86.447 J of work. |
| 10-01 | Include surface gauge pressure in the pressure-head interpretation. Use the same density in the pressure and head conversions. | A vented 2 m water column adds 19.62 kPa. |
| 10-02 | Conserve total branch flow while computing each mean speed from its own bore. | Equal flows with doubled diameter produce a fourfold speed ratio. |
| 10-03 | Handle zero flow before evaluating a friction factor. Distinguish laminar, uncertain transition and turbulent regimes. | At zero flow the threshold head is the static lift. |
| 10-04 | Solve common losses and parallel head equality together. Restrict the pump branch to nonnegative head. | Opening the bypass raises the total while reducing both cooler flows. |
| 11-01 | Separate the pad resistance from the contact resistance. At zero heat input both temperature drops vanish. | The nominal interface takes 10 K and the pad 5 K. |
| 11-02 | Weight only added area by fin efficiency and keep the exposed base area independent. | The nominal effective area is 600 cm². |
| 11-03 | Evaluate emission and absorption with absolute temperatures. Compare both directions before inferring net heat flow. | Equal temperatures give zero net exchange with nonzero emission. |
| 11-04 | Distinguish the one-node analytic limit from nonlinear radiation and identify the controlled fit conditions. | At one 60 s time constant the 80 °C case reaches 42.07 °C in 20 °C air. |
| 12-01 | Apply thermal expansion to each tolerance corner. A positive nominal clearance alone cannot clear a production interval. | The nominal 0.05 mm gap permits 0.05 mm of interference. |
| 12-02 | Correct bias before applying measurement uncertainty. Keep an inspected part separate from the drawing stack. | A 0.12 mm reading can imply a true interval of 0.09–0.13 mm. |
| 12-03 | Count full perimeter paths on each side of the pocket, using the thinnest possible wall. | A passing outside fit can be short by 0.08975 mm per side. |
| 12-04 | Hold comparison-fixture data fixed. Sweep the production corners separately and flag extrapolation above the fixture range. | A 75 °C prediction needs a new hot-soak check. |

## Comparing readings at the same instant

In **Read the data**, the sample number refers to a common coordinate unless the table explains a different convention. Reference levels are evaluated at every sampled position. A constant 0.50 mm limit beside the rail reading belongs to the same camera position as both orientations. Repeated positions on a jump remain distinct. Sample 41 in the printer release now gives +0.352472 mm against a +0.352543 mm bound at 10 ms. Taking the next envelope sample at 10.5 ms had put the reading above its own bound.

Use **Follow operating point** in `/lab/10-04` to keep the selected row at the solved intersection of the pump and circuit. The two heads are computed independently at that flow. The sweep retains ordinary points on either side. Manual sample selection releases the lock. This action never sets a control or edits the saved run.

| Experiment | Point to follow |
| --- | --- |
| 04-02 | Lamp over the roller, where the pin reaction vanishes |
| 04-04 | Position where sliding and lift would start together, if reachable |
| 06-03 | Actual camera position in both the moving-load comparison and the stationary shape |
| 08-03 | Joint separation, when it falls in the displayed load range |
| 10-04 | Pump and circuit crossing at a nonzero drive speed |
| 11-03 | Wall temperature, at which net radiation vanishes for both finishes |

The two camera motion examples in 02-01 and 02-02 keep distinct sample controls for the full move and the chosen measurement window. Loading and unloading in 05-02 also use separate controls. Component arrows share an origin and a tip index. The gas comparison follows an equal fraction of each path. The interval display compares lower bounds together and upper bounds together. Each exception is explained alongside the readings.

The [grid tests](../tests/rigs/instruments.test.ts) check matching coordinates and valid event markers across every experiment. The [table tests](../tests/rigs/table.test.ts) independently recover the pump crossing, zero clamp, equal thresholds, camera sag and thermal balance. The [browser tests](../tests/browser/trace-samples.spec.ts) follow those rows by keyboard and compare values between ordinary ticks. Full tables mount on demand. Playback suppresses live announcements until the reader pauses.

## Physical boundaries

- In 04-04 the 600 N lamp at 3.60 m and a 2 m push height give a lift threshold of 320 N. At μ = 0.40 the 800 N normal force also gives a slip threshold of 320 N. The original brief fixes μ. Even a very small change can reverse a prediction. The [onset checks](../tests/rigs/onset.test.ts) test simultaneous and single events, 1,046,115 combinations of stand settings and 1,933 reachable Euler load thresholds.
- In 05-02 an ideal material with E = 100 GPa reaches its 140 MPa yield point at 0.14% strain. Loading exactly to first yield gives zero permanent extension. The [contact and yield checks](../tests/rigs/contact-and-yield.test.ts) include 461 exact yield cases, 1,353 load positions directly over the roller and force and moment balances.
- On the engine at 25% of a cycle with 90% heat recovery, the gas has received about 311.792 J. The store supplied about 280.613 J. The remaining 31.179 J came from the hot reservoir. The external meters now distinguish energy supplied so far from the full cycle. The [energy checks](../tests/rigs/record-points.test.ts) test the combined store and gas balance at 33 positions and three recovery settings. They also cover the printer envelope and an exact elastic stress limit.

## Two printer releases in 07-03

In the free-release lab at `/lab/07-03`, open **Repeat with a 50 g mass**. The optional exercise first asks which head will ring faster. After a prediction, the bare and loaded columns follow the live controls. Each column compares the trial with the corresponding simulated record for A. The Reference selector still belongs to the original plot. The repeat leaves the controls, baseline, saved runs and grades alone.

Both models start at +0.40 mm with zero velocity. Head A carries 0.20 kg on 80 kN/m. Head B carries 0.25 kg on 100 kN/m. With the same damping ratio ζ = 0.020 they share k/m and c/m, hence the same entire free response. In the second release a rigid 0.050 kg addition moves with each head. Its attachment adds no spring, damper or extra mode. Each assembly retains its own k and dimensional viscous coefficient c = 2ζ√(km). The loaded ratio is ζ√(m/(m + 0.050 kg)). Even at the largest bare setting, the repeat uses the full 0.55 kg total.

| Simulated head | Bare damped frequency | With 50 g | Loaded RMS difference from A |
| --- | --- | --- | --- |
| A | 100.6383 Hz | 90.0172 Hz | 0 mm |
| B | 100.6383 Hz | 91.8728 Hz | 0.093084 mm |

The main mass slider and the changed 07-04 brief preserve ζ. Increasing only A’s mass to 0.25 kg there implies c rises from 5.0596 to 5.6569 N·s/m and gives 90.0136 Hz. The rigid attachment keeps c at 5.0596 N·s/m and reduces ζ to 0.017889. These are different physical tests.

**Reading the samples.** Each RMS comparison covers 481 paired offsets from 0 through 120 ms in steps of 0.25 ms, with a common release time. The position readout uses the continuous solution even between samples. For the optional mass estimate, take the nth later positive local maximum in each of A’s two sampled records. Count the release as crest zero. With elapsed time t in seconds, frequency is n/t, decay rate is α = ln(x₀/xₙ)/t, and squared natural angular frequency is u = (2πn/t)² + α². The same spring gives k = m u₀ = (m + 0.050 kg) u₁, so m = 0.050 kg × u₁/(u₀ − u₁). A nonpositive difference fails the model check. The independently inferred c = 2 × total mass × α should agree for exact readings.

| Cycles | Bare crest | Loaded crest | Inferred bare mass | Inferred stiffness |
| --- | --- | --- | --- | --- |
| 1 | 10.00 ms | 11.00 ms | 0.2380 kg | 93.99 kN/m |
| 4 | 39.75 ms | 44.50 ms | 0.1973 kg | 78.92 kN/m |
| 8 | 79.50 ms | 88.75 ms | 0.2030 kg | 81.17 kN/m |

These estimates use unrounded sample heights and no interpolation. Picking the first crest makes A appear closer to B. A single sample interval is 25% of the 1.00 ms difference between those two times. A longer window reduces the relative impact of one time step, though the particular rounding can favor four cycles over eight. Exact continuous crests recover 0.20 kg and 80 kN/m. A changed support, another active mode or a flexible attachment would invalidate the inference.

The [independent tests](../tests/rigs/retest.test.ts) integrate the force balance with RK4 across 21,164 sampled offsets. They also recover 1,024 exact cases and distinguish 201 proportional supports from nearby changes. The [Michigan State ME 451 manual, free decay](https://www.egr.msu.edu/classes/me451/me451_labs/Fall_2015/ME451_MANUAL.pdf#page=11) and [known added masses](https://www.egr.msu.edu/classes/me451/me451_labs/Fall_2015/ME451_MANUAL.pdf#page=18) give the experimental basis. These printer cases use simulated teaching data.

## Identify a sealed camera in 11-04

Open **Identify a sealed camera with paired readings** on `/lab/11-04`. The first run uses a 6 W trim heater. Adjust its repeat setting and the two sample times. Decide whether the printed differences identify the enclosure. The second goal is a test that uses less heater power while separating the predicted error bands. The optional exercise changes no grades, saved controls or reference traces.

A single 75 s time constant fits two candidate pairs of heat capacity C and total conductance G. Standard uses 60 J/K and 0.80 W/K. Heavy uses 90 J/K and 1.20 W/K. In the simulated record Heavy starts at 76 °C in 21 °C air. Its 6 W standby electronics plus the 6 W heater give the same 31 °C equilibrium as Standard with 2 W standby. Their baseline temperatures match at every instant. An unpowered case at ambient is another ambiguous record. A flat *powered* case with known power can reveal G through its steady rise when other heat paths are accounted for.

For a given enclosure hold the start, room, airflow and electronics power fixed across two runs. All changed heater power enters a single uniform node. Neglect radiation. Subtract first from repeat so the signed difference d obeys C d′ = ΔP − Gd, with d(0) = 0. At time t, d = (ΔP/G)(1 − exp(−Gt/C)). A shared additive thermometer offset cancels. Each reading also has its own ±0.10 K error allowance including rounding. The worst error in each difference is ±0.20 K. Predictions more than 0.40 K apart at either time have disjoint acceptance bands. Touching bands still overlap.

| Repeat heater | Readings at | Observed differences | Conclusion under these assumptions |
| --- | --- | --- | --- |
| 7 W | 5 and 10 s | +0.1 and +0.1 K | Both candidates fit. |
| 5 W | 120 and 240 s | −0.7 and −0.8 K | Only Heavy fits these readings. The 0.3997 K maximum gap still leaves overlapping bands. |
| 0 W | 60 and 120 s | −2.7 and −4.0 K | Heavy fits, the bands separate and heater power falls. Standby heat remains. |

**Infer two properties.** Use readings at t and 2t. Orient the two differences with the sign of ΔP to obtain x and y. A finite positive one-node model requires 0 < x < y < 2x. The decay factor r = (y − x)/x gives G = |ΔP|(1 − r)/x and C = −Gt/ln(r). Report two-sided positive ranges only if every allowed pair lies within that physical region.

Keep x inside r when varying the two observations. In the physical region G = |ΔP|(2x − y)/x² increases with x and decreases with y. Capacity is proportional to (1 − r)/(−x ln r). The factor (1 − r)/(−ln r) equals the integral of r raised to u from u = 0 to 1 and increases with r. The smallest x and largest y therefore give the lowest G and highest C. The opposite corner gives the highest G and lowest C. The two ranges are coupled and their separate endpoints cannot be combined freely.

**Challenge the assumptions.** The live comparison adds the same signed power change to the current lab settings. It samples half and all of the elapsed time. At equal starts the ideal initial slope change is ΔP/C, even with radiation. The later difference ceases to be a single exponential when the fourth-power losses differ. An air display error leaves the true temperatures unchanged. Actual air and wall warming changes heat flow. With G = 3 W/K and no radiation, 2 K of real warming cancels a 6 W reduction exactly. Greater conductance reverses the effect. Invalid powers and room temperatures are reported without changing controls.

The [measurement tests](../tests/rigs/calorimetry.test.ts) check all 40 experiments, find physical witnesses for every retained candidate, invert 1,200 independent cases and sample 15,129 paired uncertainty points. [Live tests](../tests/rigs/calorimetry-live.test.ts) include 144 independent integrations. [Keyboard tests](../tests/browser/thermal-test.spec.ts) exercise the disclosure, mobile controls, evidence and bounds. The method builds on [BYU’s lumped-capacitance model](https://www.et.byu.edu/~vps/ME340/TABLES/5.1.pdf) and [NIST’s explanation of bias](https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc113.htm). The profiles and bounded sensor errors are authored simulations. Physical hardware would require independent validation.
