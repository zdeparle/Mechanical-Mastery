import figures03 from '../figures/returns/controls/03'
import figures10 from '../figures/returns/controls/10'
import figures13 from '../figures/returns/controls/13'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:4, objective:"Distinguish measured error from true tracking error when the sensor has a constant offset.",
    checks:[
      numerical("A stable stage has constant command 12 mm and feedback reading y = x + 0.18 mm, where x is true position. The controller reports a settled error of +0.04 mm using command minus reading. Find the signed true error, command minus x.",
        "True tracking error", "mm", .22, .0005,
        "Write the true position one offset below the measured value.", [
          text("The measured position is 12 − 0.04 = 11.96 mm. Subtracting the positive offset gives x = 11.78 mm."),
          text("The true error is 12 − 11.78 = +0.22 mm."),
        ], "A sensor that reads high makes the reported shortfall smaller than the true shortfall.",
        [[-.14, "Subtracting the bias from the reported error reverses its effect. The offset must be subtracted from the measured position first."]]),
      decide("A stable temperature controller drives command minus measured temperature to zero under constant load. Its only sensor reads 3 K low at all operating points. The command is 50 °C and the heater has sufficient authority. Which true steady temperature results?", [
          ["47 °C","At 47 °C the sensor would read 44 °C, leaving a positive error."],
          ["53 °C","A true temperature 3 K above the command makes the low-reading sensor report 50 °C."],
          ["50 °C","At a true 50 °C, this sensor still reports only 47 °C."],
        ], 1, "Start with the reading at zero measured error.", [
          text("At equilibrium the reported temperature equals the 50 °C command. The physical temperature is 3 K higher than the reading."),
          text("The loop has eliminated the discrepancy it can see. An independent reference would expose the remaining bias."),
        ], "Changing the sign of the offset changes the direction of the physical error."),
    ]
  },
  {
    week:"02", anchor:2, objective:"Linearize about the loaded operating point and distinguish incremental force from total holding force.",
    checks:[
      decide("A spring presses on a stop only while x > 0. About a preload x = 0.30 mm, a proposed sinusoidal perturbation has amplitude 0.50 mm. Which local model is supported over the full cycle?", [
          ["The compressed spring tangent for every phase","The predicted compression falls below zero during part of the cycle."],
          ["A single zero stiffness for the entire cycle","The positive part of the motion includes a compressed spring carrying load."],
          ["Separate contact and released branches","Both regimes occur in the proposed motion. Transition behavior must be specified when solving across them."],
        ], 2, "Calculate the smallest and largest proposed x before differentiating a branch.", [
          text("The motion spans −0.20 to +0.80 mm. It crosses the point where the force law changes."),
          text("A tangent in contact can still describe small changes around the preload. It cannot continue through the released part of this cycle."),
        ], "An amplitude strictly below 0.30 mm would keep the prescribed path in contact."),
      numerical("A static actuator balances a restoring force F(x) = 100x + 2000x² N, with x measured in meters. At a held extension of 0.050 m, what additional force does the local linear model predict for a further 2 mm extension?",
        "Incremental force", "N", .60, .0005,
        "Evaluate the force slope at the held extension before multiplying by the increment.", [
          text("The restoring-force slope is 100 + 4000x in N/m. At the held point it is 300 N/m."),
          text("The increment is 300 × 0.002 = 0.600 N. The original 10 N holding force is already present."),
        ], "The exact increment is 0.608 N. The 0.008 N difference is quadratic in the small step.",
        [[.40, "Using the holding force divided by the extension gives a secant stiffness. The local model needs the slope at the preload."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:5, objective:"Trace an additive disturbance from its injection point through a stable feedback loop.",
    checks:[
      numerical("A linear stage obeys x = P(u + d) at steady state, with P = 0.75 mm/N and u = K(r − x), K = 4 N/mm. The constant command stays fixed. After a +8 N disturbance is added at the plant input, what signed change in x remains once the stable loop settles?",
        "Position change", "mm", 1.5, .003,
        "Write the change in controller force as a response to the position change.", [
          text("At fixed reference the controller changes its force by −4Δx. The plant sees this plus the 8 N disturbance."),
          text("Collect terms in millimeters.", String.raw`\Delta x=0.75(8-4\Delta x),\qquad 4\Delta x=6,\qquad\Delta x=+1.50\,\mathrm{mm}`),
        ], "At Δx = 1.50 mm the controller removes 6 N, leaving a net 2 N that produces precisely 1.50 mm.",
        [[6, "The plant alone would move 6 mm. Feedback produces a counteracting force as x changes."]]),
      decide("A stable negative unity loop has plant P and controller C. A displacement d is added to the plant output before measurement. With zero command and accurate sensing, which expression gives the transfer from d to the disturbed physical output?", [
          ["1/(1 + PC)","The displacement enters the output directly and the loop responds to the resulting sum."],
          ["P/(1 + PC)","This expression would carry a disturbance inserted at the plant input."],
          ["PC/(1 + PC)","This is the command response for the same loop. The disturbance bypasses the forward path initially."],
        ], 0, "Write the disturbed output as the sum of plant response and d.", [
          text("The feedback error is −y, so the plant produces −PCy. The additive displacement gives y = −PCy + d."),
          text("Collect y to obtain a direct sensitivity of 1/(1 + PC)."),
        ], "Opening the controller leaves a unit response to an output displacement, independent of the plant gain."),
    ]
  },
  {
    week:"04", anchor:5, objective:"Relate ramp-tracking error to the low-frequency loop gain after establishing stability.",
    checks:[
      decide("A stable, linear unity negative feedback loop has exactly one uncanceled integrator in its open path and a finite positive velocity constant. It has accurate sensing and no disturbances. A constant-speed command is replaced by one at twice that speed in the same direction. How does signed steady error change?", [
          ["It remains zero for both commands.","One integrator removes step error but leaves a finite error to a nonzero ramp."],
          ["It doubles.","The velocity constant is unchanged. Steady ramp error scales with command slope."],
          ["It halves as the command gets faster.","A steeper ramp requires a larger sustained error to drive the same loop faster."],
        ], 1, "Use linearity after the transient dies away.", [
          text("For an open path behaving as Kᵥ/s near zero, the low-frequency sensitivity behaves as s/Kᵥ."),
          text("Applying it to a ramp leaves a constant error equal to the ramp slope divided by Kᵥ. Doubling the slope doubles that error."),
        ], "Reversing an otherwise identical command reverses the steady error."),
      numerical("A stable unity negative feedback stage has loop transfer L(s) = 48/[s(s + 6)] with time in seconds. Accurate sensing and no saturation apply. What constant signed command speed produces settled command-minus-position error −0.35 mm?",
        "Command speed", "mm/s", -2.8, .005,
        "Only the coefficient of the integrator at low frequency sets this steady ratio.", [
          text("Taking the limit of sL(s) as s approaches zero gives the velocity constant 48/6 = 8 s⁻¹."),
          text("The ramp slope equals velocity constant times settled error, giving 8 × (−0.35) = −2.8 mm/s."),
        ], "A negative slope gives a negative lag error because the physical stage trails a decreasing command.",
        [[-16.8, "The numerator 48 alone omits the finite factor s + 6. At low frequency this factor contributes a divisor of six."]]),
    ]
  },
  {
    week:"05", anchor:4, objective:"Translate a required decay rate into a shifted stability test, keeping strict boundaries open.",
    checks:[
      {...numerical("In normalized time a feedback family has characteristic polynomial s³ + 6s² + 14s + K. Every root must lie strictly left of −1. Find the excluded upper gain boundary for this requirement.",
        "Upper boundary", "", 24, 0,
        "Map the line Re(s) = −1 onto the imaginary axis before testing the cubic.", [
          text("Set s = z − 1. Expanding gives z³ + 3z² + 5z + K − 9."),
          text("For this monic cubic the Routh first column requires 0 < K − 9 < 3 × 5. Thus 9 < K < 24."),
        ],
        "At 24 the shifted polynomial factors as (z + 3)(z² + 5). The pair on the shifted axis violates strict decay.",
        [[84, "The unshifted cubic allows K up to 6 × 14 for ordinary stability. The decay target moves that boundary inward."]]),context:"specified limit",
        limitFeedback:{
          below:"This is below the upper boundary. Shift the root line to the imaginary axis and check when the first entry in the linear row of the Routh table vanishes.",
          above:"The gain is beyond the requested boundary. Trace the shifted cubic to where the conjugate pair first reaches the prescribed line.",
        }},
      decide("A mechanism’s characteristic polynomial p(s) is tested for all roots strictly left of −3 s⁻¹. For p(z − 3), all roots are strictly stable except one simple root at z = 0. What follows for the original model?", [
          ["An original root is at zero.","The zero occurs after shifting the coordinates. Undo the substitution to locate the original root."],
          ["An original root is at +3 s⁻¹.","This reverses the substitution. The original coordinate is z minus three."],
          ["The required line contains a root.","The shifted zero maps to −3 s⁻¹. This meets ordinary stability but misses the strict requirement."],
        ], 2, "Invert the coordinate change at the exceptional root.", [
          text("In the shifted polynomial s = z − 3. The simple zero at z = 0 gives s = −3 s⁻¹."),
          text("Every other root lies farther left. The exceptional mode decays, just without the specified strict margin."),
        ], "A looser requirement of real parts below −2.9 s⁻¹ would pass for this polynomial."),
    ]
  },
  {
    week:"06", anchor:2, objective:"Test whether varying one real gain can put a conjugate pair at a specified location.",
    checks:[
      decide("A scaled negative feedback family has characteristic polynomial s² + 8s + 7 + K for positive real K. The target is −3 + 5i and its conjugate. Which modification is needed?", [
          ["Change the coefficient of s.","The target pair sums to −6. The current polynomial fixes the sum at −8 for every K."],
          ["Raise K until the pair reaches the target.","Increasing K moves complex roots vertically once formed. Their real part stays at −4."],
          ["Lower K to bring both roots toward zero.","The sum stays fixed, and the target is a complex pair with a different real part."],
        ], 0, "Compare the sum of both desired roots with the sum imposed by the polynomial.", [
          text("For a monic quadratic the coefficient of s equals the negative pole sum. Here it fixes the real part of a conjugate pair at −4."),
          text("A coefficient of six is necessary. With that change, K = 27 also matches the desired product 34."),
        ], "Substituting −3 + 5i into the original polynomial leaves imaginary part 10 regardless of K."),
      numerical("In normalized coordinates a closed loop has characteristic equation (s + 1)(s + 9) + K = 0. Select the positive gain K that puts the complex pair at an imaginary-part magnitude of 6.",
        "Gain", "", 52, .005,
        "First locate the vertical line on which any complex conjugate pair must sit.", [
          text("The pole sum is −10, so the pair must be −5 ± 6i. Its product is 25 + 36 = 61."),
          text("The constant term is 9 + K. Matching products gives K = 52."),
        ], "Completing the square leaves (s + 5)² + 36 = 0 at this gain.",
        [[61, "This is the desired full constant term. The open polynomial already contributes nine."]]),
    ]
  },
  {
    week:"07", anchor:5, objective:"Budget pure-delay phase at the limiting gain crossover without moving its magnitude.",
    checks:[
      numerical("At a loop’s only gain crossover the measured phase is −166°. An extra 11 ms of pure delay changes the displayed phase there to +172°. The display wraps to the interval (−180°, +180°]. No other dynamics change. The added lag is less than 90°. Find the gain crossover angular frequency.",
        "Crossover frequency", "rad/s", 34.906585039886586, 0.002,
        "A delay rotates the frequency response clockwise. Which representative of the second phase is within 90° below the first?", [
          text("A pure delay has unit magnitude. The second reading is at the same gain crossover. Subtract one turn from +172° to get −188° on the continuous phase branch."),
          text("The added lag is 22°. Convert to radians before dividing by the added delay.", String.raw`\omega_c=\frac{22\pi/180}{0.011}\approx34.907\ \mathrm{rad/s}`),
        ],
        "At this rate the extra delay consumes 22/360 of a period. Subtracting 22° from −166° and adding one turn recovers the displayed +172°.",
        [[536.2920792491667, "This takes the absolute difference of two wrapped readings. A lag of that size violates the given phase bound."]]),
      decide("Two continuous loops each have a single relevant gain crossover and 45° phase margin. The second crosses at twice the angular frequency of the first. For an added pure delay alone, how does the delay consuming that margin compare?", [
          ["Twice as long for the second loop","At higher frequency the same time delay causes more lag, so less time is available."],
          ["Half as long for the second loop","At fixed angle, doubling angular frequency halves the permitted time."],
          ["Equal because both margins are 45°","The angular margins are equal, while their time equivalents depend on frequency."],
        ], 1, "Express 45° as a fraction of each loop’s crossover period.", [
          text("A pure delay of one eighth of a period gives a 45° lag. The second crossover period is half as long."),
          text("Its one-eighth-period delay is therefore also half that of the first loop."),
        ], "The conclusion uses a pure delay. Added filter poles would generally move the magnitude crossover as well."),
    ]
  },
  {
    week:"08", anchor:1, objective:"Account for both gain and phase at the center frequency of a lead network.",
    checks:[
      decide("A positive unit-DC lead stage has its zero at −4 and its pole at −36 in reciprocal seconds. A stable plant had unity loop magnitude at 12 rad/s before this stage was inserted. What happens to loop magnitude at that same frequency if the other gains stay fixed?", [
          ["It stays at one.","Unit DC gain applies at zero frequency. The lead stage already amplifies at 12 rad/s."],
          ["It rises to nine.","Nine is the high-frequency limiting gain, reached asymptotically."],
          ["It rises to three.","The zero and pole magnitude factors are √10 and √(10/9). Their ratio is three."],
        ], 2, "Write the lead as (1 + s/4)/(1 + s/36) before evaluating it.", [
          text("At 12 rad/s the numerator and denominator have imaginary parts 3 and 1/3 respectively. Their magnitude ratio is three."),
          text("The earlier unity magnitude therefore becomes three. Check the actual crossover again before reporting phase margin."),
        ], "Retuning the scalar gain by one third restores unit magnitude at the old frequency."),
      numerical("A first-order lead stage has unit DC gain and real breaks at a zero and a higher-frequency pole. A sweep shows the greatest phase lead at 18 rad/s, where the magnitude of this stage alone is 2.50. Find the positive pole break frequency.",
        "Pole break", "rad/s", 45, 0.005,
        "At the geometric mean of the two breaks, relate the measured magnitude to the pole-to-zero frequency ratio.", [
          text("Let z and p be positive break frequencies. At maximum phase lead the angular frequency is √(zp)."),
          text("The squared magnitude at this point reduces to the break ratio.", String.raw`|C|^2=\frac{1+p/z}{1+z/p}=\frac pz`),
          text("Hence the pole break is 2.50 times the center frequency, or 45 rad/s."),
        ],
        "The inferred zero is 7.2 rad/s. The two breaks have product 324 (rad/s)² and place the center at 18 rad/s.",
        [[112.5, "The squared magnitude compares pole to zero. The center lies a factor of the magnitude itself below the pole."]]),
    ]
  },
  {
    week:"09", anchor:3, objective:"Track the signed effect of saturation on the integral effort, including the direction of recovery.",
    checks:[
      numerical("A force controller requests −18 N and delivers −12 N at its lower limit. For one 20 ms Euler update the normal integral drive is −9 N/s. A tracking term adds (delivered force − requested force)/0.10 s to that drive. Find the signed net change of integral effort.",
        "Effort increment", "N", 1.02, .001,
        "Work in force per second until the two contributions have been added.", [
          text("The delivered force is 6 N above the request. Tracking therefore contributes +60 N/s at this instant."),
          text("The net rate is +51 N/s. Over 0.020 s the integral effort changes by +1.02 N."),
        ], "A positive increment moves the request away from the negative extreme, even though ordinary integration alone would deepen saturation.",
        [[1.20, "This includes the tracking correction alone. The ordinary integral term subtracts 0.18 N in this update."]]),
      decide("A PI drive uses directional conditional integration. Its request is below the actuator’s lower limit. The integral gain is positive and the error becomes positive. How should the integral contribution respond now?", [
          ["Increase with the positive error.","Increasing effort brings the request back toward the available range."],
          ["Freeze until the request is inside both limits.","Blocking all integration also blocks recovery when the error points inward."],
          ["Decrease while the request is negative.","This drives the request farther below the lower limit despite the changed error."],
        ], 0, "Ask whether ordinary integration would deepen the clipping.", [
          text("A positive gain times positive error gives an increase. At the lower limit this acts toward the feasible range."),
          text("Directional clamping permits that correction. It blocks an increment pointing farther out of range."),
        ], "At the upper limit the same error would instead call for blocking the outward increment."),
    ]
  },
  {
    drawings:figures10,
    week:"10", anchor:3, objective:"Match both pole coefficients to the physical spring and damper already present before adding feedback.",
    checks:[
      decide("A force-controlled cart has mass m, spring k and physical viscous damping c. The law u = −kₓ x − kᵥ v acts along the cart axis with ideal state sensing. What changes if only the positive velocity gain is raised?", [
          ["The stiffness term alone increases.","Velocity feedback vanishes at rest. It cannot supply a static restoring force."],
          ["The effective damping term increases.","The velocity-dependent feedback force opposes motion and adds to the physical viscous force."],
          ["The inertial coefficient increases.","Acceleration gain would alter the apparent inertial coefficient. The given signal is velocity."],
        ], 1, "Write the homogeneous equation with both feedback terms on the left.", [
          text("The closed equation has coefficients m, c + kᵥ and k + kₓ on acceleration, velocity and displacement respectively."),
          text("Changing kᵥ therefore changes the damping coefficient directly. The damped poles can both move."),
        ], "At a static offset the velocity term is zero for every gain."),
      numerical("A 3 kg carriage has physical damping 7 N·s/m and a linear spring. Negative position and velocity feedback command actuator force. The position gain is chosen separately. What velocity gain puts the sum of the two closed-loop poles at −12 s⁻¹?",
        "Velocity gain", "N·s/m", 29, .005,
        "Pole sum fixes the coefficient of s after dividing by mass.", [
          text("The monic equation has linear coefficient (7 + kᵥ)/3. The pole sum is its negative."),
          text("Set 7 + kᵥ = 36 N·s/m. The feedback gain must supply 29 N·s/m."),
        ], "With this gain the negative damping-to-mass ratio is −36/3 = −12 s⁻¹, regardless of the position gain.",
        [[36, "This is the required total damping. The physical damper already provides seven."]]),
    ]
  },
  {
    week:"11", anchor:4, objective:"Use the actual applied effort in a state estimator and predict the signed consequence of actuator mismatch.",
    checks:[
      numerical("A frictionless cart and its predictor both use a mass of 4 kg and start with the same velocity. The drive provides the only force along the track. A limiter delivers +6 N for 80 ms while the predictor uses the +10 N request. No observer correction arrives in this interval. Find true velocity minus predicted velocity at its end.",
        "Velocity error", "m/s", -.08, .0002,
        "Compute the difference in momentum increments using the same time window.", [
          text("True acceleration is 1.5 m/s² and the model uses 2.5 m/s². Their signed difference is −1.0 m/s²."),
          text("Multiplying by 0.080 s gives −0.080 m/s. The predictor has run ahead."),
        ], "If the limiter and model used the same force, this source of drift would vanish.",
        [[.08, "This is predicted minus true velocity. Define the requested difference before combining the two increments."]]),
      decide("An observer predicts valve position using the latest opening command. The actuator reliably applies each command one sample later. Which input should propagate the observer from sample k to k + 1, assuming no other actuator dynamics?", [
          ["The freshly computed command at k","This applies a value to the model one interval before the plant receives it."],
          ["The average of the last two commands","A held actuator applies one of the values throughout this interval. The average models a different waveform."],
          ["The command issued at k − 1","That value actually acts over the interval being predicted."],
        ], 2, "Follow the command that was available when the actuator began its current hold.", [
          text("A one-sample delay maps a command issued at k − 1 to the interval beginning at k."),
          text("Predicting with that same held command keeps plant and model inputs aligned. The output correction can then address state error."),
        ], "At a command step, the first interval still carries the previous value. Constant commands make the mistake hard to see."),
    ]
  },
  {
    week:"12", anchor:4, objective:"Account for an extra held command before assessing discrete stability.",
    checks:[
      decide("A sampled integrator obeys xₖ₊₁ = xₖ + h uₖ. The value applied during interval k is −K xₖ₋₁. Which characteristic polynomial governs its free motion?", [
          ["z² − z + hK","The delayed correction depends on the preceding state, giving a second-order recursion."],
          ["z − 1 + hK","This is the immediate-feedback polynomial. It discards the delayed state."],
          ["z² − z − hK","The delayed term enters with a positive sign after moving the negative correction to the left."],
        ], 0, "Write a recurrence using only the state samples.", [
          text("Substitution gives xₖ₊₁ − xₖ + hKxₖ₋₁ = 0. Insert a geometric sequence in k."),
          text("The three consecutive state samples give coefficients 1, −1 and hK on descending powers of z."),
        ], "Setting K to zero leaves a unit integrator pole and a zero associated with the unused memory."),
      numerical("A held actuator and a one-sample delay give the recurrence xₖ₊₁ = xₖ − 0.81xₖ₋₁. Find the common magnitude of the closed-loop poles.",
        "Pole magnitude", "", .9, .0005,
        "Determine whether the roots are real before using their product.", [
          text("The characteristic polynomial is z² − z + 0.81. Its negative discriminant establishes a complex conjugate pair."),
          text("For conjugate roots the product is their common magnitude squared. The product 0.81 gives magnitude 0.90."),
        ], "Both poles are inside the unit circle. Ignoring the delay would instead predict a single fast-decaying pole at 0.19.",
        [[.81, "The constant term gives the product of the two roots. A shared magnitude must be squared to form that product."]]),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:2, objective:"Distinguish the physical response to sensor noise from the small residual visible in the feedback signal.",
    checks:[
      numerical("At a test frequency a stable negative unity loop has real loop gain L = 9. Command is zero. A 0.050 mm peak sinusoid n is added to the position reading, so the controller sees error −(x + n). Find the peak magnitude of actual position motion x.",
        "True motion amplitude", "mm", .045, .0001,
        "Write the complex amplitude relation for the true position before adding sensor noise.", [
          text("The loop gives x = −9(x + n), hence 10x = −9n. True motion opposes the sensor error."),
          text("Its magnitude is 0.90 × 0.050 mm = 0.045 mm."),
        ], "The reported position then oscillates by only 0.005 mm peak. A quiet reading can coexist with physical motion.",
        [[.005, "This is the residual amplitude of x + n. The requested motion is x alone."]]),
      decide("At one frequency the sensitivity of a stable scalar negative feedback loop is S = 0.6 + 0.8i. What is the complementary sensitivity magnitude there?", [
          ["Zero","Magnitudes do not add to one. Phase matters in a complex sum."],
          ["One","The sensitivity itself has unit magnitude. The complementary vector has a different length."],
          ["Approximately 0.894","Subtract the complex sensitivity from unity before taking the length."],
        ], 2, "Use the identity between the two complex transfer values.", [
          text("The complementary sensitivity is T = 1 − S = 0.4 − 0.8i."),
          text("Its magnitude is the square root of 0.4² + 0.8², or about 0.894."),
        ], "The imaginary parts of S and T cancel. The sum of their magnitudes can exceed one."),
    ]
  },
  {
    week:"14", anchor:5, objective:"Use reachable motion and timing to screen an acceptance requirement before tuning a controller.",
    checks:[
      decide("A simulated positioning axis starts at zero and holds there during a known 40 ms start delay. Its speed thereafter is limited to 25 mm/s. A test requires position within 0.10 mm of a +2.0 mm command by 100 ms after issue. What follows without modeling the controller?", [
          ["The requirement is feasible since 25 × 0.100 exceeds 2.","The actuator has only 60 ms of permitted motion after the delay."],
          ["The requirement cannot be reached in time.","Even instant maximum speed after the delay reaches only 1.50 mm, short of 1.90 mm."],
          ["A sufficiently high gain could remove this shortfall.","No gain can make the axis exceed its physical speed limit or start before the imposed delay."],
        ], 1, "Calculate the greatest forward travel during the available motion window.", [
          text("The 100 ms deadline leaves 60 ms after the fixed delay. The maximum possible displacement is 25 × 0.060 = 1.50 mm."),
          text("The closest accepted position is 1.90 mm. Any realistic acceleration restriction could only reduce the reachable distance."),
        ], "Reaching the near edge at full speed already takes 76 ms of travel, giving a total of 116 ms with delay."),
      {...numerical("An ideal slide starts at x = +3.2 mm and must be inside −1.8 ± 0.10 mm for at least the last 32 ms of a 282 ms test. It can hold at rest, then move at any speed up to 35 mm/s in either direction and stop instantly. Find the longest initial hold that permits the required dwell. Both position limits are inclusive.",
        "Maximum hold", "ms", 110, 0,
        "Locate the nearer edge when approaching from positive X. Identify the latest time the full dwell could begin.", [
          text("The nearer edge is −1.70 mm. Reaching it from +3.2 mm takes at least 4.90/35 = 0.140 s."),
          text("The slide must arrive by 282 − 32 = 250 ms. After reserving 140 ms of travel, the longest initial hold is 110 ms."),
        ],
        "Hold for 110 ms, move at −35 mm/s for 140 ms and stop at −1.70 mm for the remaining 32 ms. This path attains the bound in the stated ideal model.",
        [[142, "This permits arrival only at the test deadline. The slide must spend the final 32 ms inside the band."]]),context:"specified limit",
        limitFeedback:{
          below:"A longer hold still permits the dwell. Work back from its latest start using the nearest acceptable position.",
          above:"The slide cannot arrive in time for the full dwell. Remove the dwell from the test window before allocating travel time.",
        }},
    ]
  },
] satisfies RecallPair[]
