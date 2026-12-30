import figures01 from '../figures/returns/mechatronics/01'
import figures04 from '../figures/returns/mechatronics/04'
import figures06 from '../figures/returns/mechatronics/06'
import figures12 from '../figures/returns/mechatronics/12'
import {discrete} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:1, objective:"Carry sign and scale through the entire path from a motor encoder to the load coordinate.",
    checks:[
      decide("A drive’s screw is replaced by one of twice the lead. Encoder counts per motor turn and motor turns per screw turn stay the same. With ideal transmission and no software scale change, what happens to travel reported by software for a given actual positive move?", [
          ["The software reports twice the actual distance.","A coarser lead requires fewer counts for the same physical distance."],
          ["The software reports the actual distance.","The encoder still measures turns. The conversion from turns to distance has changed."],
          ["The software reports half the actual distance.","The new screw travels twice as far per turn, so the old distance-per-count value is half the true one."],
        ], 2, "Hold the actual distance fixed and compare how many revolutions each screw needs.", [
          text("Doubling lead halves the screw turns, motor turns and count increment needed for the same travel."),
          text("Multiplying half the count by the unchanged old factor yields half the correct position increment."),
        ], "A full screw turn would now advance the load by two old leads while the software still reports one."),
      numerical("A motor gives 2500 decoded counts per positive turn. Five motor turns drive one turn of a screw with 12 mm lead. A positive motor turn moves the tray toward decreasing x. In an ideal rigid drive, what signed change in x accompanies an increment of +3750 counts?",
        "Tray change", "mm", -3.6, .003,
        "Convert counts to motor turns before using the reduction and lead.", [
          text("The count increment corresponds to +1.5 motor turns. Through the reduction that gives 0.30 screw turns in the direction of decreasing x."),
          text("The signed change is −0.30 × 12 mm = −3.60 mm."),
        ], "A full screw turn requires 12500 counts. This increment is three tenths of that amount.",
        [[3.6, "The magnitude matches the transmission. The stated positive-count direction is toward decreasing x."]]),
    ]
  },
  {
    week:"02", anchor:2, objective:"Recover elapsed time from a wrapping counter only when the sampling bound rules out extra turns.",
    checks:[
      numerical("An unsigned eight-bit counter increments every 4 μs and wraps from 255 to 0. A captured event has count 232 and the following event has count 17. Both events coincide with ticks. If less than one wrap period elapsed, how much time passed?",
        "Elapsed time", "μs", 164, .1,
        "Count the tick from 255 to zero as one of the steps.", [
          text("There are 256 − 232 = 24 ticks to reach zero, followed by 17 more ticks. The modular difference is 41."),
          text("Each tick represents 4 μs, giving an elapsed time of 164 μs."),
        ], "Adding 41 to 232 gives 273, whose eight-bit residue is 17.",
        [[160, "Using 255 as the modulus loses one tick. The counter has 256 distinct states."]]),
      decide("A free-running 10-bit timer increments once per microsecond. Two tick-aligned events are known to be between 1 and 1500 μs apart. Their captures are 300 and 600 in time order. Which elapsed times fit?", [
          ["300 or 1324 μs","The signed capture difference is 300. One extra 1024-tick revolution still fits the stated upper bound."],
          ["Only 300 μs","Ending at the larger count does not rule out a complete intervening wrap."],
          ["300 or 724 μs","The second candidate moves in the reverse direction around the counter, reaching a different capture."],
        ], 0, "List all positive intervals congruent to the observed difference within the time bound.", [
          text("The count advances by 300 modulo 1024. Possible intervals are 300 + 1024n microseconds for nonnegative integer n."),
          text("The first two are 300 and 1324 μs. The next, 2348 μs, exceeds the bound."),
        ], "An additional overflow counter or a proven interval shorter than 1024 μs could resolve the ambiguity."),
    ]
  },
  {
    week:"03", anchor:3, objective:"Connect a fixed-window encoder speed estimate to its count resolution and its limits near zero.",
    checks:[
      decide("An incremental encoder is read over a 5 ms window. The unwrapped endpoint counts match. There were no missed edges. Without assumptions about direction changes, what is established by these two samples?", [
          ["The load stayed still throughout the window.","It could move within a count or move across edges and return before the second sample."],
          ["The net decoded increment is zero.","The endpoints establish the signed count difference. They leave the intervening trajectory unresolved."],
          ["The path length was less than one count pitch.","A reversal can retrace a path across several encoder intervals."],
        ], 1, "Compare signed endpoint change with total travel during the window.", [
          text("The subtraction in a windowed count estimator gives zero, so its reported mean speed component is zero."),
          text("The record alone cannot distinguish a stationary shaft from one that moved away and returned. Even the true endpoints can differ within a count interval."),
        ], "An edge history can reveal reversals that disappear from two endpoint readings."),
      {...numerical("A stage has signed encoder pitch +3 μm per count. Every estimate divides the net decoded count increment by an 8 ms observation duration and converts to speed. Ignoring missed counts, what is the smallest positive change between two possible speed estimates?",
        "Estimate spacing", "mm/s", 0.375, 0,
        "Neighboring signed count differences differ by one count.", [
          text("One count changes the estimated travel by 0.003 mm over the same 0.008 s."),
          text("The output levels therefore differ by 0.003/0.008 = 0.375 mm/s."),
        ],
        "A 16 ms window would halve the step, while averaging over a longer portion of the motion.",
        [[0.1875, "This is half the distance between levels. The question asks for the entire one-count increment in reported speed."]]),context:"specified limit",
        limitFeedback:{
          below:"This would require a fractional count in the fixed window. Use the smallest nonzero difference between two integer net counts.",
          above:"Adjacent count totals give a smaller speed change. Divide one pitch by the fixed observation time.",
        }},
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:4, objective:"Bound a sampled voltage error from incomplete settling after an input-channel change.",
    checks:[
      numerical("An ideal 12-bit converter spans 4.096 V in equal bins. Its input changes by 1.024 V. The acquisition path leaves a residual fraction exp(−t/τ) with τ = 0.20 μs. How long is needed to reduce this residual to half a bin?",
        "Acquisition time", "μs", .2*Math.log(2048), .0006,
        "Base the logarithm on the actual channel step and the allowed residual in volts.", [
          text("Each bin is 1 mV wide. The target residual is 0.5 mV out of an initial 1024 mV, a fraction of 1/2048."),
          text("Solve the exponential for time.", String.raw`t=0.20\ln(2048)\ \mathrm{\mu s}\approx1.525\ \mathrm{\mu s}`),
        ], "Eleven successive halvings reduce 1024 mV to 0.5 mV. Each halving takes τ ln 2.",
        [[.2*Math.log(8192), "This assumes an initial full-span 4.096 V step. The given change is only one quarter of that span."]]),
      decide("A multiplexer alternates a high voltage and a low voltage into a shared sampling capacitor. After switching high to low, the first low-channel reading is too high. Which test isolates finite settling from an additive calibration offset?", [
          ["Increase only the numerical display precision.","More printed digits leave the sampled voltage unchanged."],
          ["Subtract the same voltage from every channel.","That can conceal one error without testing its dependence on the previous input."],
          ["Repeat with several acquisition times at the same inputs.","A settling residue changes with acquisition duration. A fixed calibration offset persists."],
        ], 2, "Keep the channel values and order fixed while changing one timing condition.", [
          text("The capacitor initially retains charge from the high input. A finite acquisition interval permits only partial discharge."),
          text("A residual that shrinks approximately exponentially with acquisition time supports a settling contribution. A persistent remainder needs its own check."),
        ], "Reversing the channel step should reverse the sign of the ideal settling error."),
    ]
  },
  {
    week:"05", anchor:4, objective:"Convert a bound on relative clock drift into an allowable interval between synchronizations.",
    checks:[
      {...numerical("After synchronization two clocks can differ by up to 12 μs. Their relative rate mismatch stays within 18 parts per million in magnitude. No other timing errors apply. How much time may pass before the worst-case relative offset could exceed 75 μs?",
        "Maximum interval", "s", 3.5, 0,
        "Convert parts per million to microseconds accumulated in one second.", [
          text("A relative error of 18 parts per million accumulates at most 18 μs per second. With unknown sign it can add to the initial 12 μs."),
          text("The remaining allowance is 63 μs. At 18 μs/s it lasts 3.50 s."),
        ],
        "At that interval the sum is exactly 75 μs. Opposite signs might reduce the error but are not guaranteed.",
        [[4.166666666666667, "This assigns the full budget to drift. Initial synchronization uncertainty has already used 12 μs."]]),context:"specified limit",
        limitFeedback:{
          below:"The entire error budget has yet to be used. Convert the remaining offset after synchronization to allowable drift time.",
          above:"The clocks could drift too far apart. Add the initial mismatch and accumulated worst-case drift with the same sign.",
        }},
      decide("Two sensor boards each have clock rate error bounded by ±15 parts per million relative to the same ideal time. They agree exactly at startup. No correlation or shared oscillator is specified. Over ten ideal seconds, how large can their relative time difference become?", [
          ["Zero, since both clocks have the same rating","Equal error limits do not establish equal signed drift."],
          ["300 μs","One can gain 150 μs while the other loses 150 μs over ten seconds."],
          ["150 μs","This is the maximum departure of either board from ideal time, before comparing the two boards."],
        ], 1, "Choose the pair of allowed rate errors that separates the timestamps fastest.", [
          text("At +15 and −15 parts per million the clocks separate by 30 μs each second of ideal time."),
          text("A ten-second run can therefore accumulate 300 μs of relative error."),
        ], "Perfectly shared drift could give zero separation, but independent specifications alone do not ensure that."),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:2, objective:"Distribute electrical input power among winding loss, magnetic storage and mechanical conversion.",
    checks:[
      decide("An ideal permanent-magnet motor runs at constant positive speed with positive current increasing. Winding resistance and inductance are positive and constant. For this instant, why can terminal input power exceed shaft conversion power plus copper loss?", [
          ["Mechanical conversion is zero at constant speed.","Torque can transmit power at constant speed against an external load."],
          ["The winding is returning stored energy.","Positive current with a positive derivative increases the magnetic energy."],
          ["Magnetic energy is accumulating.","The balance includes the term Li times the current derivative. It is positive under these signs."],
        ], 2, "Multiply the armature voltage balance by current.", [
          text("The resistive term gives winding heat and back-emf times current gives ideal mechanical conversion."),
          text("The remaining term is the time derivative of half the inductance times current squared. It is positive during this current rise."),
        ], "At flat current the extra term vanishes even while the rotor continues to spin."),
      numerical("For a linear winding use v = Ri + L di/dt + e with positive terminal power vi entering the drive. At one instant R = 1.3 Ω, L = 6.0 mH, i = −2.0 A, terminal voltage v = +8.0 V and induced voltage e = +7.0 V. The parameters are constant. What is the signed rate of change of magnetic energy, positive for increasing storage?",
        "Field energy rate", "W", -7.2, 0.005,
        "Take the signed winding voltage after subtracting the induced and resistive terms. Compare the sign of the current with its slope.", [
          text("The resistive drop is 1.3 × (−2.0) = −2.6 V. The inductor sees 8.0 − (−2.6) − 7.0 = +3.6 V, so the current is increasing at 600 A/s."),
          text("The current is negative and moving toward zero. The derivative of half the inductance times current squared is Li di/dt = 0.006 × (−2) × 600 = −7.2 W."),
        ],
        "Terminal power is −16 W. Copper loss of +5.2 W, conversion power of −14 W and storage rate of −7.2 W sum to −16 W.",
        [[7.2, "A positive current slope can reduce stored magnetic energy when the current is negative. Keep the sign of the current in the energy derivative."]]),
    ]
  },
  {
    week:"07", anchor:4, objective:"Bound a simulated brake-energy pulse by the available capacitor energy headroom.",
    checks:[
      {...numerical("In an ideal drive simulation a capacitor alone must absorb a returned electrical pulse of 1.10 J. It begins at 20 V and must remain at or below 24 V. Neglect losses and ripple. Find the smallest capacitance satisfying this energy condition.",
        "Minimum capacitance", "mF", 12.5, 0,
        "Subtract the initial stored energy from the allowed final energy.", [
          text("The usable increase in energy is half the capacitance times the difference of the squared voltages."),
          text("At the limit, solve for capacitance.", String.raw`C=\frac{2(1.10)}{24^2-20^2}=0.0125\ \mathrm{F}`),
        ],
        "The stored energy increases from 2.50 J to 3.60 J. A physical drive review would also need pulse-current and component limits.",
        [[137.5, "This uses the square of the 4 V change. A capacitor that starts charged has an energy increment proportional to the difference of squares."]]),context:"specified limit",
        limitFeedback:{
          below:"The returned pulse can push the voltage above its ceiling. Calculate the increase in stored energy up to that ceiling.",
          above:"The capacitor has spare energy capacity at the voltage ceiling. Set the increase in stored energy equal to the returned pulse.",
        }},
      decide("Two identical ideal link capacitors begin at 12 V and 20 V respectively. They have the same 25 V upper limit. Which capacitor has greater capacity to absorb an additional braking pulse before reaching the limit?", [
          ["The one at 12 V","Both share the same final energy ceiling. The lower starting voltage leaves more unused energy capacity."],
          ["The one at 20 V","Higher starting voltage means more energy already stored, leaving less headroom."],
          ["Both accept the same energy","Equal capacitance and maximum voltage give equal final energies. The starting energies differ."],
        ], 0, "Compare final energy minus initial energy for each capacitor.", [
          text("The available energy is proportional to 25² minus the starting voltage squared."),
          text("These differences are 481 and 225 V². The 12 V case accepts more than twice as much energy."),
        ], "A capacitor already at 25 V would have zero energy headroom in this model."),
    ]
  },
  {
    week:"08", anchor:3, objective:"Balance motor inertia against reflected load when changing the effective travel per motor radian.",
    checks:[
      decide("An ideal motor drives a prescribed linear acceleration through an effective travel radius r. Ignore friction. At the present radius rotor inertia and translating load each require equal positive motor torque. What happens to total acceleration torque if r is halved, leaving all masses and the linear acceleration unchanged?", [
          ["It falls to half the original.","Only the load term halves. The rotor accelerates twice as fast."],
          ["It stays the same.","The two contributions change by reciprocal factors. Their sum need not stay fixed."],
          ["It rises to 1.25 times the original.","One contribution doubles while the other halves, making 2.5 equal units in place of two."],
        ], 2, "Track angular acceleration and the force lever arm separately.", [
          text("Rotor torque is proportional to 1/r and load torque is proportional to r for fixed linear acceleration."),
          text("If each originally required T, the new demand is 2T + 0.5T = 2.5T. The old demand was 2T."),
        ], "The new motor speed at any given linear speed is also twice the original. A torque comparison alone cannot settle drive choice."),
      numerical("A motor with rotor inertia 0.00045 kg·m² drives an 18 kg translating load at positive acceleration. Travel is r meters per motor radian. For an ideal massless transmission and no other resistance, what effective radius makes rotor and load acceleration torque equal?",
        "Effective radius", "mm", 5, .003,
        "Write both motor torques using the same linear acceleration a.", [
          text("Rotor acceleration torque is J a/r. Accelerating the load requires force ma and hence torque mar at the motor."),
          text("Equating the two gives r² = J/m = 0.000025 m². The positive radius is 5 mm."),
        ], "For a = 1 m/s² each contribution is 0.090 N·m. The angular acceleration is 200 rad/s².",
        [[.025, "This is the numerical result of converting J/m as though it were a length in meters. J/m has units of area. Take its square root first."]]),
    ]
  },
  {
    week:"09", anchor:1, objective:"Separate a constant torque bias from the direction-dependent resistance by reversing at matched speeds.",
    checks:[
      numerical("A drive needs +0.42 N·m at constant +40 rad/s and −0.26 N·m at constant −40 rad/s. Assume one constant bias plus resistance that reverses sign with velocity and has equal magnitude at matched speeds. What positive magnitude of reversing resistance is present at 40 rad/s?",
        "Resistance magnitude", "N·m", .34, .0005,
        "Write the forward and reverse demands with the same bias and opposite resistance signs.", [
          text("The two signed equations are b + R = 0.42 and b − R = −0.26 in N·m. Their difference removes b."),
          text("Twice the resistance is 0.68 N·m, giving R = 0.34 N·m."),
        ], "A bias of +0.08 N·m reconstructs both measurements with this resistance.",
        [[.08, "This is the constant component from the signed average. The odd component comes from the half-difference."]]),
      decide("Steady forward and reverse torques were measured at a single matched speed magnitude. With a common bias plus Coulomb and linear viscous friction, what further information is needed to separate the two friction coefficients?", [
          ["A second distinct nonzero speed magnitude with matched directions","The second magnitude gives an independent intercept-and-slope equation after canceling the bias."],
          ["More repeated pairs at the original speed alone","Repeats can reduce noise but provide the same relation between Coulomb and viscous terms."],
          ["Only the motor’s rotor inertia","Inertia contributes no torque at constant speed and cannot distinguish these two resistance terms."],
        ], 0, "Write the resistance magnitude after removing the common bias.", [
          text("At one speed magnitude Ω the resistance magnitude is the Coulomb term plus the viscous coefficient times Ω."),
          text("A second speed supplies a second equation. Subtract them to find the viscous slope and then recover the intercept."),
        ], "Two distinct speeds give a fit under this model. A third speed allows a separate check on linearity."),
    ]
  },
  {
    week:"10", anchor:2, objective:"Combine amplitude and per-sample slew limits before committing the next actuator command.",
    checks:[
      decide("A current controller’s last applied value was −0.80 A. A new request is +1.20 A. The limit is ±1.50 A and the slew bound is 0.25 A per update. Choose the feasible first update closest to the request.", [
          ["Jump to +1.20 A because it is within the amplitude limit","Amplitude alone ignores the allowed change from the previous applied value."],
          ["Move to +0.25 A because the request has changed sign","That step would cross 1.05 A from the previous value, beyond the per-update bound."],
          ["Move to −0.55 A, still negative","The largest allowed increase is +0.25 A relative to the previous −0.80 A."],
        ], 2, "Form an interval around the last applied command.", [
          text("The slew constraint gives [−1.05, −0.55] A. The amplitude interval is wider and does not reduce it."),
          text("The closest feasible value to +1.20 A is −0.55 A. A reversal can take several samples."),
        ], "The first change is exactly +0.25 A. Using the latest request as the new origin would bypass the slew limiter."),
      {...numerical("A controller has last applied current +1.90 A and requests +3.00 A. The amplitude bound is ±2.00 A. Absolute slew is limited to 80 A/s with a 4 ms update. Choose the feasible current closest to the request and report its signed change from the last applied current.",
        "Current increment", "mA", 100, 0,
        "Find the smaller of the allowed upward slew and the remaining positive amplitude room.", [
          text("The rate bound permits an upward step of 80 × 0.004 = 0.320 A. The positive current limit permits only 0.100 A from 1.90 A."),
          text("The new output is +2.00 A. Its signed increment is +0.10 A or +100 mA."),
        ],
        "The realized average rate is 25 A/s over this interval. It sits below the allowed 80 A/s.",
        [[320, "This consumes the entire slew allowance and reaches 2.22 A, exceeding the amplitude bound."]]),context:"specified limit",
        limitFeedback:{
          below:"The request lies farther in the positive direction. Find the largest increase that meets the amplitude and slew bounds together.",
          above:"The resulting current exceeds the amplitude limit. Add the change to the previously applied value before testing both constraints.",
        }},
    ]
  },
  {
    week:"11", anchor:3, objective:"Relate a change in motion duration to acceleration and jerk limits for a fixed normalized path.",
    checks:[
      {...numerical("A smooth move takes 0.40 s and has peak jerk magnitude 135 m/s³. Travel and normalized position history are fixed. What minimum new duration limits the peak jerk to 40 m/s³ when only the time scale changes?",
        "Duration", "s", 0.6, 0,
        "Count how many time derivatives turn position into jerk.", [
          text("For the same travel and normalized path the third derivative scales as the inverse cube of duration."),
          text("The duration must grow by the cube root of 135/40, or 1.5. The new minimum is 0.60 s."),
        ],
        "The jerk multiplier is (2/3)³ = 8/27, reducing 135 to exactly 40 m/s³.",
        [[0.7348469228349535, "A square-root change would apply to acceleration. Jerk carries a third inverse-time factor."]]),context:"specified limit",
        limitFeedback:{
          below:"Jerk would exceed the limit. Scale the original peak by the cube of the old duration divided by the proposed duration.",
          above:"The peak jerk is lower than required. Shorten the move until the cubic scaling brings the peak to its ceiling.",
        }},
      decide("A smooth stroke keeps the same normalized profile but doubles both travel and duration. Which changes occur in the peak magnitudes of speed and acceleration, assumed nonzero?", [
          ["Speed halves and acceleration falls to one quarter.","Those are the time-only effects. Travel has also doubled."],
          ["Speed stays the same and acceleration halves.","The travel factor cancels one time factor. A second inverse-time factor remains in acceleration."],
          ["Speed doubles and acceleration stays the same.","This overlooks the longer time available for the longer move."],
        ], 1, "Write position as a distance scale times a function of normalized time.", [
          text("Peak speed scales with distance divided by duration. Doubling both gives the same peak speed."),
          text("Peak acceleration scales with distance divided by duration squared. The resulting multiplier is 2/4 = 0.5."),
        ], "Peak jerk would drop to one quarter because its time denominator is cubed."),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:1, objective:"Register a position reference at the captured edge and preserve the later count increment.",
    checks:[
      decide("A homing simulation latches the encoder count at an index. The carriage travels another 0.40 mm before stopping. Which record should establish the count associated with the nominal index position?", [
          ["The count latched at the index edge","It belongs to the physical datum. Subsequent travel must remain visible in the reported final position."],
          ["The first count after the carriage stops","Using the stopped count as the index erases the post-edge motion."],
          ["The average of captured and stopped counts","This invents a datum partway along the stopping path, where no index event occurred."],
        ], 0, "Separate the event that defines position from the event that ends motion.", [
          text("The index defines a known coordinate at the instant of capture. The encoder continues to record movement after it."),
          text("Use the captured count to set the coordinate offset and evaluate the stopped position with the later count."),
        ], "Changing stopping distance should alter the final coordinate while leaving the index coordinate unchanged."),
      discrete(numerical("An ideal index is located at x = −1.20 mm. An unwrapped encoder increases by one count for each +4 μm of travel. The stage stops at count 8260 with calibrated x = −0.52 mm. What count must have been captured at the index?",
        "Captured count", "", 8090, .01,
        "Work backward from the signed difference between the two positions.", [
          text("The stopped position is +0.68 mm beyond the index. At +0.004 mm per count this corresponds to +170 counts."),
          text("Subtract 170 from the stopped count to recover the earlier capture of 8090."),
        ], "Starting at count 8090 and adding 170 advances from −1.20 to −0.52 mm as required.",
        [[8430, "This adds the stopping increment to the later count. The known increment must be removed to find the capture."]]),{count:['count','counts','tick','ticks','encoder count','encoder counts']}),
    ]
  },
  {
    week:"13", anchor:3, objective:"Distinguish a sustained discrepancy from an isolated sample and handle gaps according to the stated latch rule.",
    checks:[
      {...numerical("A monitor latches on three consecutive valid samples with absolute position discrepancy strictly above 30 μm. A missing sample resets the count. Starting from reset, samples every 4 ms beginning at t = 0 give +32, −35, missing, +30, −31, −33, +37 μm. At what time does the latch first set?",
        "First latch time", "ms", 24, 0,
        "Absolute value determines magnitude. Equality and missing samples both interrupt the run.", [
          text("The first two samples qualify. The missing sample at 8 ms resets the count. The exact 30 μm at 12 ms also fails the strict comparison."),
          text("Magnitudes 31, 33 and 37 μm occur at 16, 20 and 24 ms. The third qualifies at 24 ms."),
        ],
        "There are only two time intervals between the first and third qualifying samples.",
        [[20, "Treating 30 μm as sufficient would start a run at 12 ms. The threshold is strict."]]),context:"specified limit",
        limitFeedback:{
          below:"The required streak has yet to complete. Reset on both the missing sample and the sample at the exact threshold.",
          above:"The latch has already set by then. Locate the first three qualifying samples in a row and use the timestamp of the third.",
        }},
      decide("A simulated position monitor requires four consecutive fresh acquisitions above threshold. The bus repeats an old over-threshold packet twice with the same acquisition identifier. How many distinct over-threshold acquisitions do the original packet and these two repeats establish?", [
          ["Three, since the controller read three packets.","Repeated delivery is not evidence of a new physical acquisition."],
          ["One, since all copies refer to the same acquisition.","The monitoring rule counts fresh acquisitions. A sequence identifier exposes the duplicates."],
          ["Zero, since repeats invalidate the original reading.","The first valid acquisition remains one observation. Repeated delivery alone does not erase it."],
        ], 1, "Count independent acquisition identifiers before counting threshold crossings.", [
          text("All three packets carry one physical sample. The receiver can associate them using the unchanged identifier."),
          text("Only one fresh over-threshold observation is established. Any timeout or stale-data action needs its own rule."),
        ], "A burst of retransmissions should not transform one observation into four consecutive fresh readings."),
    ]
  },
  {
    week:"14", anchor:3, objective:"Bound a continuous tracking error between independent samples using the measured endpoints and a physical speed limit.",
    checks:[
      decide("A stationary target is observed with an independent probe at both ends of every interval of length at most h. Absolute stage speed never exceeds V. What is the smallest universal travel allowance beyond the largest sampled true error using the nearer observation?", [
          ["Vh, since only the preceding observation can be used","The complete record includes the later observation too, so the nearest endpoint can be closer."],
          ["Zero, since every interval has two observations","An out-and-back excursion can occur between two identical endpoints."],
          ["Vh/2, since a nearest endpoint is at most h/2 away","Use the speed bound in either time direction from the closer observation."],
        ], 2, "Treat this as a retrospective check with both endpoints already available.", [
          text("Each instant lies within half the interval length of at least one endpoint. The speed bound limits the distance to that observed position."),
          text("The absolute error relative to the fixed target is at most the worst endpoint error plus Vh/2."),
        ], "A triangular excursion at the speed limit can approach this allowance even when both sampled errors are zero."),
      {...numerical("An offline acceptance record covers the full run, including both endpoints. For a fixed target the largest sampled error magnitude is 14 μm, and the probe error is bounded by 4 μm. Absolute stage speed is at most 60 mm/s. Find the largest uniform sample gap for which the nearest-endpoint bound guarantees true error at most 36 μm throughout.",
        "Maximum gap", "ms", 0.6, 0,
        "Budget the probe uncertainty before allowing for motion to either side of an observation.", [
          text("At sample times the true error can be 18 μm. The remaining 18 μm allows 0.30 ms at 60 μm/ms."),
          text("Every interior time must lie within 0.30 ms of a sample. With both endpoints observed, consecutive samples may be 0.60 ms apart."),
        ],
        "At the midpoint of the widest gap the bound is 14 + 4 + 60 × 0.30 = 36 μm.",
        [[0.3, "This is the maximum distance in time to the nearest sample. A complete record can use the closer of two bounding observations."]]),context:"specified limit",
        limitFeedback:{
          below:"The nearest-endpoint bound leaves reserve. Use the remaining error budget to find the largest permitted half-gap.",
          above:"Unobserved motion can use more than the remaining error budget. Check half a gap of worst-case travel plus both error contributions.",
        }},
    ]
  },
] satisfies RecallPair[]
