import figures01 from '../figures/returns/computing/01'
import figures06 from '../figures/returns/computing/06'
import figures07 from '../figures/returns/computing/07'
import figures09 from '../figures/returns/computing/09'
import figures11 from '../figures/returns/computing/11'
import figures12 from '../figures/returns/computing/12'
import figures14 from '../figures/returns/computing/14'
import {discrete,reported} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:3, objective:"Convert units before combining rates measured over unequal intervals.",
    checks:[
      decide("A script logs heater power in watts and duration in milliseconds. Power is constant within each interval, but both power and duration can vary between intervals. How can the script reliably recover total energy in joules?", [
          ["Sum power times duration and divide by 1000.","One watt times one millisecond gives one millijoule."],
          ["Multiply the simple mean power by total seconds.","That gives every power sample equal weight even if one lasts longer."],
          ["Sum power divided by duration in seconds.","That quotient has units of watts per second. Energy requires watts times seconds."],
        ], 0, "What duration should multiply each watt reading?", [
          text("Each interval contributes P times elapsed seconds. Milliseconds become seconds on division by 1000."),
          text("Summing those contributions gives the energy. The conversion factor can be applied once to the sum."),
        ], "A 1 W heater left on for 1000 ms contributes exactly 1 J."),
      numerical("An injector runs at 9 L/min for 4 s and at 3 L/min for the next 16 s. Treat the rates as exact and constant within each interval. What volume should a log-processing function report in liters?",
        "Delivered volume", "L", 1.4, .001,
        "Weight each rate by the length of its own interval.", [
          text("The two durations in minutes are 4/60 and 16/60. Multiply by the corresponding rates."),
          text("The first pulse delivers 0.60 L and the second 0.80 L, for 1.40 L total."),
        ], "The implied mean rate is 4.2 L/min, closer to the low rate that ran longer.",
        [[2, "The simple mean of 9 and 3 L/min weights both rates equally. The high rate lasts only a fifth of the run."]]),
    ]
  },
  {
    week:"02", anchor:3, objective:"Translate a half-open slice into included samples and elapsed intervals.",
    checks:[
      numerical("A recorder samples every 2.5 ms without gaps. A Python program keeps values[8:25] from a 50-sample record. How much time separates the first and last retained readings?",
        "Time span", "ms", 40, .01,
        "Python excludes the stop index. Write the last included index first.", [
          text("The first reading is index 8 and the last is 24. Their indices differ by 16."),
          text("Sixteen intervals at 2.5 ms span 40 ms, even though there are 17 retained samples."),
        ], "Time stamps at indices 8 and 24 are 20 and 60 ms after index zero.",
        [[42.5, "Seventeen retained readings bound only sixteen elapsed intervals."]]),
      decide("A Python list contains eight hourly readings at times 0 through 7 h. Which slice keeps the complete closed interval from 2 through 5 h and no other readings?", [
          ["data[2:5]","The final retained index is 4. The 5 h endpoint is missing."],
          ["data[2:6]","Index 2 is included and index 6 is excluded."],
          ["data[1:5]","This selects hours 1 through 4, shifting the interval one hour early."],
        ], 1, "List the four time stamps needed before choosing indices.", [
          text("Here each time in hours equals the zero-based index. The required indices are 2, 3, 4 and 5."),
          text("Choose the first excluded index as the stop, one past 5."),
        ], "Four readings span three one-hour gaps. The expected slice length is 6 − 2 = 4."),
    ]
  },
  {
    week:"03", anchor:2, objective:"Use the full error interval to distinguish assured acceptance, rejection and uncertainty.",
    checks:[
      {...reported(numerical("A gauge reports 26.064 mm. The true length must lie between 25.95 and 26.10 mm inclusive. What is the largest symmetric hard error bound around this reading that still guarantees compliance? Treat all decimals as exact.",
        "Maximum bound", "mm", .036, 0,
        "Compute the distance to each permitted endpoint.", [
          text("There is 0.114 mm of room on the low side and 0.036 mm on the high side."),
          text("The smaller clearance controls. A bound of ±0.036 mm reaches the upper endpoint exactly, which is allowed."),
        ], "The resulting lower endpoint is 26.028 mm. Any larger bound permits an excessive length.",
        [[.075, "Half the full tolerance works only for a reading at the center of that tolerance."]]),'length limit'),limitFeedback:{"below": "A symmetric interval this narrow stays within both limits. Increase its half-width until the nearer endpoint just reaches a limit.", "above": "The high end of the interval extends past the allowed range. Center the interval on the actual reading and compare both distances to the limits."}},
      decide("A batch rule accepts a true mass of at least 498 g and strictly less than 502 g. A scale reads 503 g with a hard error bound of ±1 g. What can the program conclude for this item?", [
          ["Accept it because the mass may be as low as 502 g.","Equality at the upper limit fails the rule. Acceptance would also require every possible mass to qualify."],
          ["Leave it open because 502 g is still possible.","Uncertainty would require a possible mass on each side of the decision. Even 502 g is outside the accepted set."],
          ["Reject it because every possible mass is too high.","The minimum compatible mass is the excluded upper endpoint. No allowed mass can generate this reading."],
        ], 2, "Translate the wording into an interval. Which endpoints belong to it?", [
          text("The error bound gives the closed interval [502, 504] g for the true mass. The rule accepts [498, 502) g."),
          text("The value 502 g belongs to only the first interval. There is no overlap, so the item is rejected."),
        ], "If the rule allowed equality at 502 g, the uncertain mass could fall inside or outside the limits. The same reading would leave the decision open."),
    ]
  },
  {
    week:"04", anchor:3, objective:"Use a residual in physical units to decide whether an iterative answer meets its contract.",
    checks:[
      decide("A displacement solver may perform at most 12 updates. It succeeds as soon as the force residual has magnitude at most 0.20 N. After update 11 the residual is +0.35 N. Update 12 moves the estimate 1.2 mm and gives exactly −0.20 N. What status should the routine return?", [
          ["Failure because no updates remain.", "The last allowed update still produces a valid test point. Check its residual before declaring a failure."],
          ["Success at the last permitted update.", "The residual is exactly on the included limit. The final update is within budget."],
          ["A further update to test step size.", "The rule sets no displacement tolerance. A thirteenth update would also exceed the budget."],
        ], 1, "Test the force tolerance on every new iterate, including the last one.", [
          text("After update 11 the imbalance magnitude exceeds 0.20 N. The loop may continue."),
          text("At update 12 the magnitude equals 0.20 N. The inclusive comparison succeeds, so return that estimate with a success flag and the signed residual."),
        ],
        "With a residual of −0.21 N on the final update, the budget would expire before convergence. A 1.2 mm step by itself decides neither case."),
      discrete(numerical("A correction loop starts with a residual of +48 N. Every completed update multiplies that signed residual by −0.5 exactly. How many updates are needed before its magnitude first reaches 1.5 N or less?",
        "Updates", "", 5, .001,
        "Count the initial residual as update zero.", [
          text("The magnitude after n updates is 48 divided by 2ⁿ. Alternating signs do not alter the stopping condition."),
          text("The ratio 48/1.5 is 32 = 2⁵. At 5 updates the residual is −1.5 N. Its magnitude equals the permitted maximum."),
        ], "At four updates the residual is still +3 N.",
        [[1, "After one update −24 N is numerically below +1.5 N but its magnitude is far too large."]]),{count:['update','updates','iteration','iterations']}),
    ]
  },
  {
    week:"05", anchor:1, objective:"Define a function’s valid physical inputs and enforce the unit conversion in its output.",
    checks:[
      numerical("A function accepts signed shaft torque in N·m and signed shaft speed in rpm. It returns signed mechanical power in watts. What should it return for torque −1.8 N·m and speed +1500 rpm?",
        "Power", "W", -90*Math.PI, .05,
        "How many radians of rotation occur each second?", [
          text("Positive 1500 rpm is 25 turns per second, or 50π rad/s."),
          text("The negative torque opposes this motion. Its signed power is −1.8 × 50π = −282.74 W."),
        ], "The same torque does −3.6π J of work each turn. Multiplying by 25 turns per second agrees.",
        [[-45, "This uses turns per second directly. Each turn sweeps 2π radians."]]),
      decide("A helper infers constant belt tension from positive work divided by forward travel. Its caller passes 5 J and exactly 0 m. What result respects a finite constant-force model?", [
          ["Return 0 N.","Zero force over a zero stroke still delivers zero work."],
          ["Return the largest representable force.","Any finite force times zero displacement still gives zero work."],
          ["Reject the input pair as inconsistent.","No finite constant force can deliver 5 J over zero displacement."],
        ], 2, "Substitute the proposed inputs into the forward equation.", [
          text("For a constant force along travel, W = Fs. At s = 0 this gives zero for every finite F."),
          text("The specified 5 J conflicts with that model. The caller needs an input error rather than a guessed load."),
        ], "With both inputs zero the force would be indeterminate. Positive work makes this case inconsistent."),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:2, objective:"Invert a tabulated linear segment and check whether the inverse is unique.",
    checks:[
      decide("A continuous piecewise-linear calibration gives 1, 4 and 2 volts at increasing loads of 0, 20 and 50 N. A single reading is 3 V. What can a function infer on this load range?", [
          ["Two distinct loads fit.","Each adjacent pair spans 3 V once, on a different branch."],
          ["The load must lie below 20 N.","The falling branch above 20 N also crosses 3 V."],
          ["No load fits because the table reverses.","A reversal breaks uniqueness but both segments still interpolate."],
        ], 0, "Check every adjacent pair of rows for a crossing.", [
          text("On the rising branch, 3 V is two thirds of the way from 1 to 4 V, giving 13.33 N."),
          text("On the falling branch, 3 V is halfway from 4 to 2 V, giving 35 N. The reading alone cannot choose between them."),
        ], "Giving the branch or restricting the operating range to one segment would restore uniqueness."),
      numerical("A linear calibration between adjacent rows reports 4.5 V at 20 °C and 1.5 V at 80 °C. A probe reads 3.3 V. What temperature should the inverse routine return on this segment?",
        "Temperature", "°C", 44, .01,
        "Use the voltage change from the first row with its sign.", [
          text("The fractional progress is (3.3 − 4.5)/(1.5 − 4.5) = 0.4. Both differences are negative."),
          text("Advance 0.4 of the 60 °C span from 20 °C to get 44 °C."),
        ], "The decreasing slope is −0.05 V per degree. A 24 degree increase predicts a 1.2 V drop.",
        [[24, "The interpolation gives a 24 degree rise from the first row. Add its 20 °C starting value."]]),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:2, objective:"Bound the contribution of a missing time interval without inventing a signal shape.",
    checks:[
      {...numerical("A torque log accounts for +0.72 N·m·s of angular impulse outside a missing 40 ms interval. During the gap torque is known only to remain between −5 and +9 N·m inclusive. What is the smallest total signed angular impulse consistent with those bounds?",
        "Lower limit", "N·m·s", 0.52, 0,
        "How much can the lowest permitted torque remove during the gap?", [
          text("A 40 ms gap is 0.040 s. Holding −5 N·m throughout gives the minimum contribution −0.20 N·m·s."),
          text("Add that contribution to the known +0.72 to obtain +0.52 N·m·s."),
        ],
        "The largest possible total is 1.08 N·m·s. Zero filling would pick one interior estimate.",
        [[0.72, "A zero-filled gap is possible but does not give the smallest allowed total."]]),context:"specified limit",
        limitFeedback:{
          below:"Subtract the measured contribution, then divide by the missing duration. This would require a mean torque below the permitted floor.",
          above:"A constant torque at its lower endpoint throughout the missing interval gives a smaller total. Include the entire gap in seconds.",
        }},
      decide("A power channel loses 2 s of data. Both adjacent endpoint readings are 4 W. The only other information is a 0 to 10 W hard bound throughout the gap. Which statement remains valid without choosing an interpolation model?", [
          ["The gap must contribute exactly 8 J.","The two endpoints do not force the power to stay constant between them."],
          ["The gap can contribute at most 20 J.","The pointwise ceiling times duration gives an upper bound for any trace."],
          ["The gap must contribute at least 8 J.","Power could dip below 4 W between those readings."],
        ], 1, "Distinguish a pointwise bound from an assumed straight line.", [
          text("For every time in the gap the power lies between 0 and 10 W. Integrate both inequalities over 2 s."),
          text("The energy lies within 0 to 20 J. Linear interpolation would give 8 J but is only one admissible model."),
        ], "A triangular dip from 4 to 0 and back to 4 W over the interval delivers 4 J."),
    ]
  },
  {
    week:"08", anchor:1, objective:"Apply a combined absolute and relative comparison consistently at small and large scales.",
    checks:[
      decide("A test accepts an estimate if the error magnitude is at most the larger of 0.02 mm and 1% of the reference magnitude. For a reference of −3.00 mm, which estimate passes? Treat decimals as exact.", [
          ["−2.96 mm","The error is 0.04 mm, outside both allowances."],
          ["−3.05 mm","Adding the allowances would permit this error. The rule takes the larger one."],
          ["−3.03 mm","This error is exactly the inclusive 0.03 mm allowance."],
        ], 2, "Compute the tolerance with the magnitude of the reference.", [
          text("The relative allowance is 0.01 × 3 = 0.03 mm. The absolute allowance is smaller."),
          text("The accepted interval is [−3.03, −2.97] mm. Only its left endpoint occurs in the list."),
        ], "Reversing all signs would give the same verdicts."),
      {...numerical("A flow comparator uses the larger of 0.015 L/min and 0.5% of the absolute reference. At what positive reference flow are these two error allowances equal?",
        "Reference flow", "L/min", 3, 0,
        "Express half a percent as a fraction.", [
          text("At the crossover, 0.005 times the reference equals 0.015 L/min."),
          text("Dividing by 0.005 gives 3 L/min."),
        ],
        "A 1 L/min reference uses the absolute floor. At 6 L/min the relative allowance is 0.030 L/min.",
        [[0.03, "Treating 0.5% as 0.5 makes the allowance one hundred times too large."]]),context:"specified limit",
        limitFeedback:{
          below:"At this flow the percentage allowance is smaller than the absolute floor. Increase the reference until both terms coincide.",
          above:"The percentage rule already dominates here. Divide the absolute floor by the fractional tolerance to locate equality.",
        }},
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:3, objective:"Decide whether two load readings resolve a force and its location or leave a singular system.",
    checks:[
      numerical("Two tared vertical sensors at x = −0.20 m and +0.40 m under a level rigid bar read 80 and 160 N upward. There is a single downward point load and no other force or couple. Where is the load relative to x = 0 in static equilibrium?",
        "Load coordinate", "m", .2, .001,
        "Preserve the signs of both sensor coordinates when taking moments.", [
          text("Balance vertical forces to find the downward load, 240 N. The sensor moment is −0.20 × 80 + 0.40 × 160 = 48 N·m."),
          text("The downward force must cancel that moment, giving x = 48/240 = +0.20 m."),
        ], "The right reading is twice the left. The load lies twice as far from the left cell as from the right.",
        [[.4, "This is the distance from the left cell to the load. The left cell is 0.20 m from the coordinate origin."]]),
      decide("A rigid platform has two unknown vertical support forces at the same x coordinate in a planar model. A downward load acts on their common line. No couples act. Can force and moment balance determine both reactions?", [
          ["Yes, the two reactions must be equal.","Balance fixes a sum. Equal sharing would need an additional physical condition."],
          ["No, only their sum is fixed.","The moment equation is a multiple of the force equation because all the lever arms coincide."],
          ["No, equilibrium is impossible.","The resultant of the two reactions can cancel the load on its own line."],
        ], 1, "Write the moment equation about the common line.", [
          text("Every force has zero moment there. Taking moments elsewhere only multiplies the vertical force balance by a common distance."),
          text("Any permitted split of the total balances the load. Separate stiffness or deformation data could constrain the split."),
        ], "Both a 50/50 split and a 60/40 split give the same resultant and moment."),
    ]
  },
  {
    week:"10", anchor:2, objective:"Preserve a sign-changing bracket while distinguishing existence from uniqueness.",
    checks:[
      decide("A continuous position residual is negative at 0 mm and positive at 8 mm. Its midpoint value is also positive. Which conclusion is justified after this one check?", [
          ["The interval 0 to 4 mm contains a zero.","Opposite endpoint signs and continuity preserve a valid bracket there."],
          ["The interval 4 to 8 mm contains no zero.","Positive endpoint values do not rule out two interior crossings."],
          ["Exactly one zero lies between 0 and 8 mm.","A net sign change permits multiple crossings without a monotonicity condition."],
        ], 0, "Which two readings still have opposite signs?", [
          text("Retain the negative left endpoint and the positive midpoint. Continuity gives at least one zero between them."),
          text("This update reduces the bracket while leaving the number of other roots unresolved."),
        ], "A residual proportional to (x − 2)(x − 5)(x − 7) has these signs and three roots."),
      discrete(numerical("A calibration routine starts with a 12 mm wide sign-changing interval for a continuous residual. Each update halves the width and keeps a bracket. No midpoint is an exact root. What is the smallest number of completed updates that guarantees, from bracket width alone, that the midpoint of the remaining bracket is within 0.05 mm of some root?",
        "Updates", "", 7, .001,
        "Midpoint error is bounded by half the retained width.", [
          text("After n updates the largest distance from midpoint to either end is 6/2ⁿ mm."),
          text("After 6 updates the midpoint bound is 0.09375 mm. After 7 updates it is 0.046875 mm, inside the requested tolerance."),
        ], "The final full width is 0.09375 mm. A root anywhere in that interval lies close enough to its midpoint.",
        [[8, "Requiring the full bracket width to fall below 0.05 mm takes one extra update."]]),{count:['update','updates','bisection','bisections','halving','halvings']}),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:3, objective:"Integrate signed samples on their own unequal intervals and state what interpolation assumes.",
    checks:[
      numerical("A current logger gives +2 A at 0 s, −2 A at 0.5 s and +6 A at 2.5 s. Assume linear changes between readings. Find the net signed charge transferred.",
        "Charge", "coulomb", 4, .005,
        "Use the average of the endpoints separately on each time span.", [
          text("The first segment has opposite endpoints of equal size, so its signed area vanishes."),
          text("The second segment lasts 2 s with average current (−2 + 6)/2 = 2 A. Net charge is +4 C."),
        ], "The second segment crosses zero at 1 s. Its negative and positive triangles contribute −0.5 and +4.5 C.",
        [[2.5, "Treating both time intervals as 1.25 s shortens the interval that carries all the net charge."]]),
      decide("Pump samples at 0, 1 and 5 s read 0, 6 and 0 L/s. A script joins adjacent points by straight lines. Which statement describes its volume estimate?", [
          ["The estimate is 10 L from the simple average.","A simple sample average weights timestamps equally, including both endpoints."],
          ["Every smooth flow history through the samples must deliver exactly 15 L.","Smooth traces can bow above or below the straight segments."],
          ["Linear interpolation gives 15 L, allowing other true volumes.","The two triangular areas are 3 and 12 L."],
        ], 2, "Treat the logged trace as two triangles with different bases.", [
          text("The rise contributes half of 1 s times 6 L/s. The fall contributes half of 4 s times 6 L/s."),
          text("The sum is 15 L. The logged values alone cannot determine curvature between samples."),
        ], "For example, a smooth rate 1.5t(5 − t) L/s with t in seconds fits all three readings. Its integral is 31.25 L, more than double the estimate."),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:2, objective:"Locate a threshold event within one time step and state what endpoint tests can miss.",
    checks:[
      decide("A limit switch trips whenever pressure exceeds 6 bar. A monitor reads 5 bar at both ends of one step. The true pressure is continuous but its shape is otherwise unknown. What can be concluded?", [
          ["The switch remained clear.","A continuous pressure spike could cross 6 bar and return between samples."],
          ["A trip is possible but cannot be established.","Both a flat record and an intervening peak agree with the two readings."],
          ["Exactly two threshold crossings occurred.","The readings allow a flat trace that never reaches the limit."],
        ], 1, "Sketch in words two different traces between the same readings.", [
          text("Holding 5 bar throughout gives no event. Rising to 7 bar at midstep and falling to 5 gives a trip."),
          text("Straight interpolation would report no event. That model rules out a peak by assumption."),
        ], "A certified bound on rate of change could sometimes rule out the peak without an additional sample."),
      numerical("A loading rig compares a measured force with a moving reference. At 0.20 s the force is 8 N and the reference 14 N. At 0.65 s they are 16 N and 12 N. Assume linear interpolation of both traces within this step. At what clock time do they agree?",
        "Crossing time", "s", 0.47, 0.0005,
        "Interpolate measured force minus reference, then find its zero.", [
          text("The signed difference goes from −6 to +4 N over 0.45 s. A difference of two linear traces is linear."),
          text("Zero is six tenths of the way through that rise. Add 0.60 × 0.45 s to the starting 0.20 s to get a crossing at 0.47 s."),
        ],
        "At that instant the force is 8 + 0.60 × 8 = 12.8 N, and the reference is 14 − 0.60 × 2 = 12.8 N.",
        [[0.27, "This is the time since the start of the step. The clock was already running at the first sample."]]),
    ]
  },
  {
    week:"13", anchor:3, objective:"Distinguish residual bias from typical residual size on independent check data.",
    checks:[
      numerical("On an independent run a fixed model predicts 10, 15 and 20 N. A reference gauge displays 13, 15 and 23 N in that order. The gauge reads 1 N high on every sample. Find the RMS prediction error against corrected readings, weighting all samples equally.",
        "RMS error", "N", 1.7320508075688772, 0.0005,
        "Remove the known offset from the readings first. Do not fit another offset to these test data.", [
          text("Corrected readings are 12, 14 and 22 N, so corrected minus predicted gives +2, −1 and +2 N."),
          text("Use all three squared errors in the mean.", String.raw`e_{\rm RMS}=\sqrt{\frac{2^2+(-1)^2+2^2}{3}}\,\mathrm N=\sqrt3\,\mathrm N\approx1.732\ \mathrm N`),
        ],
        "The corrected residuals still average +1 N. Their RMS must be at least that magnitude, even with the instrument offset removed.",
        [[2.449489742783178, "That RMS uses the uncorrected readings. A high-reading reference overstates every measured force."]]),
      decide("Two temperature models have the same zero mean residual on a reserved run. One has residuals consistently positive during warming and negative during cooling. What should the analyst do before using it in both directions?", [
          ["Examine errors by direction and compare their magnitudes.","Opposite conditional biases can cancel in the overall mean."],
          ["Accept both as equally accurate.","A common mean says little about individual errors or directional patterns."],
          ["Add a single offset equal to the mean residual.","That offset is zero and would leave the directional pattern unchanged."],
        ], 0, "What happens if the run contains equal amounts of warming and cooling?", [
          text("Group observations by the direction of temperature change. Compute the average residual and its spread within each group."),
          text("Opposite signs can flag missing dynamics or directional dependence. A separate trial can test these explanations."),
        ], "Residual pairs (+4, −4) and (+1, −1) have the same mean and very different sizes."),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Track imported and returned energy separately when estimating net use over a cycle.",
    checks:[
      decide("A meter records energy entering a drive as positive and energy returning as negative. A cycle imports 120 J and returns 105 J. Each magnitude has a hard ±2 J error bound. The two errors can vary independently. What range of net energies is justified by these bounds?", [
          ["13 to 17 J","This allows error in just one of the two readings."],
          ["Exactly 15 J","A difference cancels identical additive offsets, but the two errors need not match."],
          ["11 to 19 J","The smallest import combined with the largest return gives 11 J. Opposite extremes give 19 J."],
        ], 2, "Write net draw as the difference between two positive magnitudes.", [
          text("The least possible net draw is 118 − 107 = 11 J. The largest is 122 − 103 = 19 J."),
          text("A hard worst-case bound includes both extreme combinations, even when the nominal flows nearly cancel."),
        ], "The 4 J uncertainty is over a quarter of the net reading despite small errors relative to each flow."),
      numerical("A drive meter records three consecutive constant-power intervals as a loaded lift travels down. The drive draws 90 W for 3 s, returns 85 W for 4 s as it brakes, then draws 10 W for 2 s. At the battery terminals, what is the signed net energy drawn? Use draw positive and neglect wiring losses.",
        "Net energy", "J", -50, 0.05,
        "Accumulate imported and returned joules separately. Use the direction of each power flow.", [
          text("The two positive intervals draw 90 × 3 + 10 × 2 = 290 J. The braking interval returns 85 × 4 = 340 J."),
          text("The signed draw is 290 − 340 = −50 J. The drive has supplied net energy to the battery."),
        ],
        "The meter accumulates 270 J, then −70 J after braking. The final 20 J of draw still leaves a negative total.",
        [[630, "Adding magnitudes gives the total exchanged in both directions. Energy flowing back to the battery reduces net draw."]]),
    ]
  },
] satisfies RecallPair[]
