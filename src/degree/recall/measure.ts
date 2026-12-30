import figures05 from '../figures/returns/measure/05'
import figures08 from '../figures/returns/measure/08'
import figures09 from '../figures/returns/measure/09'
import {reported} from '../discrete'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Apply a calibration correction with the right sign and verify that the reference conditions match.",
    checks:[
      numerical("At the operating point a force indicator reports 248.6 N on a 250.0 N reference. Its error is known to be an additive constant over the short test range under unchanged conditions. A test part gives an indication of 241.2 N. What corrected force should be reported?",
        "Corrected force", "N", 242.6, .005,
        "Find what must be added to the indication to recover the reference.", [
          text("The indicated error is 248.6 − 250.0 = −1.4 N. The applicable correction is +1.4 N."),
          text("Add this correction to 241.2 N. The corrected test reading is 242.6 N."),
        ], "Applying the same rule back to 248.6 N recovers the 250.0 N reference.",
        [[239.8, "This adds the signed indication error. A correction must oppose that error."]]),
      decide("A length probe reads consistently 12 µm high on a reference at 20 °C. The only calibration evidence is at that temperature. A fixture test is conducted at 50 °C, with no information about temperature response. Which treatment is defensible?", [
          ["Subtract 12 µm and declare the bias removed.","The sign is plausible but the change of conditions leaves transfer of the correction unverified."],
          ["Check the correction at the use temperature or bound its change.","The earlier observation establishes an offset under its own conditions only."],
          ["Add 12 µm because the instrument reads high.","Adding this offset would increase the observed positive error at the calibration temperature."],
        ], 1, "Separate the direction of a correction from its range of validity.", [
          text("The reference check calls for a negative correction at 20 °C. It does not identify a thermal slope."),
          text("A reference check at 50 °C or a justified transfer model with uncertainty is needed to assess the field correction."),
        ], "Two probes can agree at 20 °C while having very different temperature coefficients."),
    ]
  },
  {
    week:"02", anchor:2, objective:"Use approach direction in a hysteretic calibration and quantify the ambiguity when direction is unknown.",
    checks:[
      decide("A slow force sweep gives the same output of 2.00 V at 48 N on loading and 53 N on unloading. Both branches are monotone. A stored trace contains just this voltage with no history. What force is uniquely supported?", [
          ["48 N, because loading comes first","Acquisition order supplies no evidence that the saved point was on the loading branch."],
          ["50.5 N, the midpoint of the two values","The midpoint is a modeling choice. The reading does not select it over either calibrated force."],
          ["Neither force is uniquely identified","Two distinct branch inputs produce the same stored reading."],
        ], 2, "Invert each branch separately at the stored voltage.", [
          text("The rising calibration identifies 48 N and the falling calibration 53 N for the same indication."),
          text("Without approach history or another discriminator, the voltage has at least two candidate forces. Averaging cannot recover the missing history."),
        ], "A direction flag would distinguish these two readings. A unique inverse on that branch also requires the voltage to identify just one force there."),
      numerical("A transducer reads 0.030F + 0.10 V under increasing force and 0.030F + 0.16 V under decreasing force, with F in newtons. A 1.66 V reading is known to be on the decreasing branch. Find the indicated force from the correct inverse.",
        "Force", "N", 50, .005,
        "Choose the intercept for the direction used in this run.", [
          text("On the decreasing branch subtract 0.16 V from 1.66 V. The force-dependent signal is 1.50 V."),
          text("Dividing by 0.030 V/N gives 50.0 N."),
        ], "The increasing calibration at 50 N predicts 1.60 V, a 60 mV difference at the same force.",
        [[52, "This uses the increasing-force intercept of 0.10 V. The run approached from higher force."]]),
    ]
  },
  {
    week:"03", anchor:5, objective:"Apply a specified guard band to an upper limit and distinguish lack of acceptance from a confirmed violation.",
    checks:[
      reported(numerical("A part is accepted by rule only if corrected length plus twice combined standard uncertainty is no greater than 12.050 mm. Independent additive standard uncertainties are 3 and 4 µm. What is the largest corrected length this rule accepts?",
        "Acceptance boundary", "mm", 12.04, 0,
        "Combine the standard uncertainties before applying the multiplier.", [
          text("The root sum of squares is 5 µm. Twice this is a guard band of 10 µm, or 0.010 mm."),
          text("Subtract that amount from 12.050 mm to get 12.040 mm. The inclusive rule accepts equality."),
        ], "At 12.041 mm the upper comparison becomes 12.051 mm, beyond the limit.",
        [[12.036, "A linear sum of the two contributions gives a larger band than the specified independent standard-uncertainty model."]]), 'length limit'),
      decide("A procedure declares compliance when the entire reported uncertainty interval lies inside the tolerance, noncompliance when it lies wholly outside, and otherwise requests review. A measurement gives [9.96, 10.04] mm against [9.90, 10.00] mm. Which outcome follows?", [
          ["Request review","The measurement interval contains values inside the tolerance and values above it."],
          ["Declare compliance","The upper part of the reported interval extends past the permitted maximum."],
          ["Declare noncompliance","The interval overlaps acceptable values. It is not wholly outside the tolerance."],
        ], 0, "Compare the intervals as sets before considering the midpoint.", [
          text("From 9.96 to 10.00 mm the reported interval overlaps the permitted values. From just above 10.00 to 10.04 mm it exceeds the limit."),
          text("The specified rule assigns this overlap case to review. It gives no definite disposition from the midpoint alone."),
        ], "A smaller uncertainty could resolve the issue if a new corrected value were sufficiently far from the boundary."),
    ]
  },
  {
    week:"04", anchor:1, objective:"Infer a sensor time constant from the remaining step error, accounting for the input’s own rise time.",
    checks:[
      decide("A lab estimates a probe time constant from the time for the output to cover 1 − 1/e of its total change (about 63%). The reference records a slow input ramp lasting nearly as long as the output rise. What is the most defensible interpretation?", [
          ["The output crossing gives the probe time constant exactly.","The one-time-constant crossing assumes the input was an effectively instantaneous step."],
          ["The reference rise time can simply be subtracted.","The entire input history influences the output. Crossing times generally do not add."],
          ["The input record must be included in the fit or replaced by a faster known step.","The observed transient reflects both the changing stimulus and the probe’s response."],
        ], 2, "Which input waveform leads to a single-exponential step response?", [
          text("For an ideal step the remaining first-order error falls as exp(−t/τ). During a finite ramp the target itself continues changing."),
          text("The 63% crossing then combines two effects. Fit the probe equation to the measured input and output, or repeat with a much faster stimulus."),
        ], "A very fast probe could follow the ramp closely while its recorded rise still took almost the ramp duration."),
      numerical("A first-order probe sees a verified instantaneous step from 12 to 42 °C and starts in equilibrium. After 8 s it reports 36 °C. Find the model time constant.",
        "Time constant", "s", 8/Math.log(5), .005,
        "Use the fraction of the original temperature gap still unclosed.", [
          text("The remaining gap is 6 K out of an initial 30 K. Thus exp(−8/τ) = 0.20."),
          text("Taking natural logarithms gives τ = 8/ln 5 ≈ 4.97 s."),
        ], "After another 8 s the model leaves only 20% of the 6 K gap, predicting 40.8 °C.",
        [[8, "At one time constant 36.8% of the initial gap remains. The reported gap is already down to 20%."]]),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:4, objective:"Translate sampling skew into a signed phase error and separate it from true sensor lag.",
    checks:[
      numerical("Two channels receive the same 250 Hz cosine. A samples at the displayed time. B samples 80 µs later but is assigned the same displayed time. Under the convention cos(ωt + φ), what phase of B relative to A results solely from this skew? Report the angle between −180° and +180°.",
        "Apparent phase", "°", 7.2, .005,
        "Write B’s value at its actual sample time t + Δt.", [
          text("The later sample gives cos(ωt + ωΔt), so B appears advanced under the displayed timestamps."),
          text("The fraction of a cycle is 250 × 80 × 10⁻⁶ = 0.020. Multiplying by 360° gives +7.20°."),
        ], "A 4 ms period divided into fifty equal offsets gives 80 µs per step, matching one fiftieth of a turn.",
        [[-7.2, "A true waveform delay relative to the same clock would give a negative phase. B instead samples farther ahead on the same waveform."]]),
      decide("A dual-channel recorder has a fixed nonzero timing skew. A measured phase mismatch is small at both test frequencies and no phase wrapping occurs. If skew is its only cause, how should the mismatch magnitude change when frequency triples?", [
          ["It triples.","A fixed delay occupies three times the fraction of a cycle."],
          ["It stays constant.","A fixed time offset and a fixed phase angle are different across frequencies."],
          ["It falls to one third.","The period shortens, so a fixed offset occupies a larger fraction of the cycle."],
        ], 0, "Express phase error in cycles before converting to degrees.", [
          text("The mismatch in cycles is frequency times the fixed timing offset."),
          text("Tripling frequency triples that product. The no-wrap condition preserves the direct comparison."),
        ], "A constant phase over a frequency sweep would call for a different explanation than fixed timing skew alone."),
    ]
  },
  {
    week:"06", anchor:3, objective:"Translate ideal converter bin width to a physical-input step without confusing code count and highest code.",
    checks:[
      decide("An ideal 10-bit ADC maps a 5 V span into equal-width bins. A replacement covers the same span with 12 bits. What happens to the voltage width of one bin?", [
          ["It halves.","One additional bit would halve the width. This change adds two."],
          ["It becomes one quarter as wide.","The number of distinct codes increases from 1024 to 4096."],
          ["It decreases by 20%.","The count of bins depends exponentially on bit count."],
        ], 1, "Count distinct binary codes in each converter.", [
          text("Each added bit doubles the code count for the same voltage interval."),
          text("Dividing the unchanged span by four times as many bins gives one quarter of the earlier width."),
        ], "The smaller step improves ideal quantization. The analog noise and accuracy still need independent checks."),
      withWords(numerical("An ideal 11-bit converter covers −2.048 to +2.048 V in equal-width bins. A linear sensor chain converts displacement to voltage at 0.50 V/mm. What displacement corresponds to one bin width in micrometers?",
        "Displacement step", "µm", 4, .0005,
        "Use the entire bipolar span and count all possible codes.", [
          text("The 4.096 V span contains 2048 bins. The voltage step is 0.002 V."),
          text("Dividing by 0.50 V/mm gives 0.004 mm or 4 µm. Noise may make the usable resolution coarser than this bin width."),
        ], "A 1 mm ideal input change spans 0.50 V or 250 bins. This gives the same 4 µm per bin.",
        [[2, "Using only the positive half of the range would halve the computed bin width."]])),
    ]
  },
  {
    week:"07", anchor:3, objective:"Correct an unnormalized spectrum for coherent gain and distinguish interior real-tone bins from DC.",
    checks:[
      numerical("A real sinusoid falls exactly on an interior DFT bin. In a 1024-sample windowed record its unnormalized positive-bin magnitude is 384 V. The window’s coherent gain is 0.50. Assume no leakage from other components or the negative-frequency image. Find the sinusoid’s peak amplitude.",
        "Peak amplitude", "V", 1.5, .001,
        "Restore the matching negative-frequency contribution and undo window attenuation.", [
          text("For an isolated real interior tone the bin magnitude is half the peak amplitude times the sample count and coherent gain."),
          text("The peak is 2 × 384/(1024 × 0.50) = 1.50 V."),
        ], "A 1.50 V cosine under these assumptions contributes 0.75 × 512 = 384 V to the positive bin.",
        [[.75, "This value keeps only one member of the conjugate pair after gain correction. Recover the real peak from both."]]),
      decide("A constant 2 V input is multiplied by an 80-sample window whose sample sum is 40. The DFT is unnormalized. How should its DC bin be converted back into the constant voltage?", [
          ["Multiply the DC bin by two, then divide by 40.","DC has no distinct negative-frequency partner to restore."],
          ["Divide by sample count regardless of the window.","Windowing changes the weight of the constant component unless the average weight is one."],
          ["Divide by 40 with no doubling.","At zero frequency the bin is the weighted sum of the constant samples."],
        ], 2, "Evaluate the DFT exponential at frequency zero.", [
          text("Every phase factor is one, so the DC coefficient is 2 × 40 = 80 V."),
          text("Dividing by the sum of the weights restores 2 V. Interior one-sided amplitude scaling does not apply at DC."),
        ], "Blindly doubling this bin would report 4 V for a 2 V input."),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:4, objective:"Use opposing strain-grid orientations to separate shear from a common normal strain contribution.",
    checks:[
      decide("Two matched grids sense the same patch of a shaft in torsion. Their angles are +45° and −45°, measured from local x toward y. A uniform temperature change adds a common apparent strain. Which operation recovers the signed engineering shear γxy at small strains?", [
          ["Subtract the −45° reading from the +45° reading.","The common offset cancels and the opposite half-shear terms add."],
          ["Average the two readings.","The shear terms cancel in the mean and leave the common contribution."],
          ["Double the +45° reading alone.","A single doubled reading keeps twice the common thermal offset."],
        ], 0, "Compare the normal strain transformation at the two doubled angles.", [
          text("The two readings contain the same axial mean and thermal shift. Their shear contributions are +γ/2 and −γ/2."),
          text("Subtracting in the specified order recovers γ. Matched thermal response and common local temperature matter."),
        ], "At zero torque a uniform temperature change would move both readings together and leave the difference zero."),
      numerical("Matched +45° and −45° strain gauges at the same shaft station report +310 and −90 microstrain. Assume a common additive offset, small strain, linear isotropic elasticity and shear modulus 70 GPa. Find the signed shear stress in the orientation where γ = ε₊₄₅ − ε₋₄₅.",
        "Shear stress", "MPa", 28, .005,
        "Form a strain difference before applying the shear modulus.", [
          text("Subtracting the two readings gives engineering shear 400 microstrain, or 0.000400."),
          text("The shear stress is 70,000 MPa × 0.000400 = +28.0 MPa."),
        ], "The two readings have a common mean of 110 microstrain and opposite departures of 200 microstrain, consistent with the difference.",
        [[14, "Half the difference is a tensor strain component. The shear modulus multiplies the engineering shear for this stress law."]]),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:4, objective:"Balance competing thermal paths to distinguish sensor temperature from the intended measurand.",
    checks:[
      numerical("A passive temperature bead has conductance 0.18 W/K to a hot surface and 0.02 W/K to surrounding air at 20 °C. It reads 74 °C at steady state. Neglect radiation and self-heating. Estimate the actual surface temperature.",
        "Surface temperature", "°C", 80, .005,
        "Heat leaving the bead toward the air must arrive from the surface.", [
          text("The air path removes 0.02 × (74 − 20) = 1.08 W. The surface must supply 1.08 W through its 0.18 W/K contact."),
          text("A 6 K difference is required. The surface is therefore at 74 + 6 = 80 °C."),
        ], "The bead sits between the two temperatures and closer to the surface with the larger conductance.",
        [[68, "Subtracting the contact difference would make both the air and surface cooler than the passive bead, leaving no heat source."]]),
      decide("A passive sensor touches a warm pipe in cooler air. The true pipe and air temperatures remain fixed. Contact conductance to the pipe is unchanged. What does improving insulation against air exchange do to its steady reading? Ignore self-heating and radiation.", [
          ["It lowers the reading toward air temperature.","Reducing heat loss to air reduces the cooling bias of the bead."],
          ["It raises the reading toward pipe temperature.","The pipe receives greater relative weight in the two-path balance."],
          ["It leaves the reading fixed because steady storage is zero.","Zero storage still permits heat to pass from pipe to bead to air."],
        ], 1, "Compare the competing thermal conductances.", [
          text("The bead temperature is the conductance-weighted mean of the pipe and air temperatures."),
          text("Reducing the smaller-temperature path raises this mean. The limiting reading as air conductance tends to zero is the pipe temperature."),
        ], "The time response may also change. A final-value improvement alone does not establish faster settling."),
    ]
  },
  {
    week:"10", anchor:4, objective:"Correct a differential-pressure offset before converting to flow and recognize weak signals near zero.",
    checks:[
      decide("A forward-flow meter uses Q = K√Δp for nonnegative true pressure difference. A positive zero offset remains in the pressure signal. A test covers five distinct positive true flows with this fixed offset and positive K. Where does the flow estimate have the largest relative error?", [
          ["At the highest flow, where the raw pressure is largest","A fixed offset becomes small compared with the true differential at high flow."],
          ["The same percentage at every flow","An additive differential-pressure bias does not act as a constant multiplicative gain."],
          ["At the smallest flow, where the offset can dominate","The relative error depends on offset divided by true differential pressure."],
        ], 2, "Write the ratio of inferred flow to actual flow.", [
          text("If the pressure bias is b > 0, the flow ratio is √(1 + b/Δp)."),
          text("As true differential pressure decreases toward zero this ratio grows. At zero flow itself a relative error is undefined."),
        ], "A zero-flow trial could reveal a positive indicated flow from the offset alone."),
      numerical("A meter uses Q = 0.40√Δp L/s with corrected Δp entered in kPa. A no-flow check shows an additive +1.0 kPa pressure indication. During a run the raw reading is 10.0 kPa. Assume the offset is unchanged and flow is forward. Find corrected flow.",
        "Flow", "L/s", 1.2, .0005,
        "Remove the additive error in the pressure domain where it arises.", [
          text("The corrected pressure difference is 10.0 − 1.0 = 9.0 kPa."),
          text("Taking the square root and applying the scale gives 0.40 × 3 = 1.20 L/s."),
        ], "Reversing the relation gives (1.20/0.40)² = 9.0 kPa. Adding the instrument offset restores the displayed 10.0 kPa.",
        [[.4*Math.sqrt(10), "This applies the conversion to the uncorrected pressure. The positive offset makes the apparent flow too large."]]),
    ]
  },
  {
    week:"11", anchor:5, objective:"Trace a constant acceleration error through velocity and displacement reconstruction.",
    checks:[
      numerical("A recorder reconstructs position from acceleration. At the start its position is correct but its velocity is 5 mm/s too high. Its acceleration reading has a constant bias of −3 mm/s² throughout the next 6 s. Assume exact integration and no other errors. Find the signed final position error, reconstructed minus true.",
        "Position error", "mm", -24, 0.005,
        "Start with the initial error in velocity. Does that error keep the same sign for all six seconds?", [
          text("The velocity error starts at +5 mm/s and ends at 5 − 3 × 6 = −13 mm/s. The motion of the object itself cancels in the error equation."),
          text("This linear velocity error averages (5 − 13)/2 = −4 mm/s. Its area over 6 s is −24 mm."),
        ],
        "The initial-velocity contribution is +30 mm. The acceleration bias contributes −3 × 6²/2 = −54 mm. Their sum is −24 mm.",
        [[-54, "That drift comes from acceleration bias alone. Include the initial velocity error for the entire interval."]]),
      decide("A reconstructed displacement differs from a trusted reference by +1 mm at 1 s, +4 mm at 2 s and +9 mm at 3 s. Both start at the same position. Under a single constant-error model, which source matches all three differences?", [
          ["A constant positive acceleration bias","Two integrations of a constant give a quadratic position error with correct initial velocity."],
          ["A constant positive initial velocity error alone","That error would give position differences in the ratio 1 to 2 to 3."],
          ["A fixed offset in the position reference alone","That offset would appear at the start and remain constant."],
        ], 0, "Compare the error divided by time with the error divided by time squared.", [
          text("The three position differences divided by time squared all equal 1 mm/s²."),
          text("They fit half an acceleration bias times t², with bias +2 mm/s². Constant initial velocity error alone would instead scale with t."),
        ], "The same model predicts +16 mm at 4 s. An independent reference there could test the extrapolation."),
    ]
  },
  {
    week:"12", anchor:4, objective:"Keep a check artifact’s process-control question separate from a product acceptance rule.",
    checks:[
      decide("A reference block continues to produce readings inside statistically established control limits with no unusual run pattern. A production dimension measured afterward lies beyond its drawing tolerance. What follows from the block record alone?", [
          ["The product must pass because the gauge is in control.","A stable measurement process can report a genuinely out-of-tolerance product."],
          ["The instrument must be recalibrated because a part was outside tolerance.","Part variation and measurement-system drift are different possible explanations."],
          ["The block gives no control signal and cannot disposition the part.","The check monitors the measurement process. Part acceptance requires its own measurement and decision rule."],
        ], 2, "Which object generated the control history?", [
          text("The limits describe expected variation when reading the check artifact under the established process."),
          text("A routine block reading supports continuity of that check. It does not convert a product tolerance into a control limit or settle a product decision."),
        ], "A process may be statistically stable and still produce parts outside their specifications."),
      {...numerical("A check gauge’s historical mean on a fixed artifact is 15.002 mm with individual-reading standard deviation 0.003 mm. Readings are independent, with that same mean and standard deviation. The chart follows averages of four readings. Using known parameters, what is the upper three-standard-error control limit for each group mean?",
        "Upper limit", "mm", 15.0065, 0,
        "The chart follows averages of four independent readings.", [
          text("The subgroup standard error is 0.003/√4 = 0.0015 mm."),
          text("Add three standard errors to the historical center. The upper limit is 15.002 + 0.0045 = 15.0065 mm."),
        ],
        "An individual chart would be wider. Neither chart directly supplies a drawing tolerance.",
        [[15.011, "This uses three individual-reading standard deviations instead of the spread of a four-reading mean."]]),context:"length limit",
        limitFeedback:{
          below:"This places the upper line too low and can flag groups the chart rule would retain. Start at the historical center and add three standard errors of the mean.",
          above:"This places the upper line too high and can hide a signal. Reduce the individual spread to the spread of a group mean before adding the allowance.",
        }},
    ]
  },
  {
    week:"13", anchor:2, objective:"Separate randomized treatment contrasts within blocks from differences confounded with time or batch.",
    checks:[
      numerical("Three independent days each receive both randomized settings A and B. The day means in watts are (A, B) = (70, 74), (90, 87), (56, 61). Each day is to receive equal weight. Find the estimated mean effect B minus A across blocks.",
        "Mean effect", "W", 2, .005,
        "Use signed differences within each day.", [
          text("The three paired B minus A effects are +4, −3 and +5 W. Only on the second day is B lower than A."),
          text("The average is (4 − 3 + 5)/3 = +2 W. The result describes these blocks and does not establish significance."),
        ], "The B totals exceed the A totals by 6 W across three equally weighted days.",
        [[4, "Averaging absolute differences discards the reversal on day two. Keep the signs for a treatment contrast."]]),
      decide("A proposed trial runs every A setting on one machine and every B setting on another. Both machines can use either setting. Which revision separates the setting effect from an unknown fixed machine difference?", [
          ["Run both settings on each machine with randomized order.","Within-machine comparisons remove an additive machine effect, and randomization avoids fixing setting to time order."],
          ["Take more readings of the two original runs.","Additional measurements of the same assignment do not separate machine and setting."],
          ["Use the same operator but keep settings assigned to different machines.","Removing an operator difference leaves machine identity confounded with setting."],
        ], 0, "Ask whether either machine supplies a comparison of both settings.", [
          text("The original design has no machine that sees both treatments. Any between-machine difference could be attributed to either cause."),
          text("Compare settings within each machine using independent runs, with order randomized and suitable reset between runs."),
        ], "If effects differ across machines, keep those contrasts visible and examine the interaction rather than reporting only their average."),
    ]
  },
  {
    week:"14", anchor:4, objective:"Apply a lower uncertainty screen to measured pump performance and interpret its limits.",
    checks:[
      decide("A pump qualifies at a test point when the measured efficiency minus twice its standard uncertainty reaches at least 80%. At point A the estimate is 85% with uncertainty 3 percentage points. At point B it is 84% with uncertainty 2 percentage points. Apply the rule independently at each point. Which points qualify?", [
          ["A only", "The higher estimate also has a larger uncertainty. The rule uses a lower comparison value."],
          ["B only", "B reaches the inclusive cutoff. A falls below it after the larger deduction."],
          ["Both A and B", "Both estimates exceed the requirement before the deductions. Compare again after subtracting two standard uncertainties."],
        ], 1, "Keep the allowance in percentage points and pay attention to whether the rule allows equality.", [
          text("At A the deduction is 6 percentage points, giving 85% − 6 percentage points = 79%. This misses the requirement."),
          text("At B the deduction is 4 percentage points. The resulting 80% meets the inclusive requirement exactly."),
        ],
        "A has the higher measured efficiency but the lower comparison value. Neither outcome establishes an exact true efficiency."),
      {...numerical("In an independent pump trial the hydraulic output is 4.80 kW and shaft input is 6.00 kW. The reported standard uncertainty of efficiency is 0.018 in absolute fraction units. The review uses measured efficiency minus twice this uncertainty. What lower value should it compare to the requirement, expressed as a percentage?",
        "Lower comparison value", "%", 76.4, 0,
        "Find the measured efficiency before applying the stated subtraction.", [
          text("The measured ratio is 4.80/6.00 = 0.800. Twice the standard uncertainty is 0.036 in the same fraction units."),
          text("Subtract to obtain 0.764, or 76.4%. This is the review rule’s lower value. A confidence level would require a statistical model."),
        ],
        "The reduction is 3.6 percentage points from the measured 80.0%.",
        [[78.2, "This subtracts only one standard uncertainty. The procedure asks for twice that amount."]]),context:"specified limit",
        limitFeedback:{
          below:"This sets the comparison too low. Check the measured efficiency first and deduct twice the stated fraction before converting to a percentage.",
          above:"This gives the trial too much credit. Subtract the full two-standard-uncertainty allowance from the measured ratio, using the same fraction units for both.",
        }},
    ]
  },
] satisfies RecallPair[]
