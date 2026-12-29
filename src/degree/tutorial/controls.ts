import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 3, after: 1,
    start: {
      prompt: 'Assume ordinary negative feedback. Which check can rule out zero steady error even before the proportional gain is used?',
      options: [
        {text: 'Compare the force needed at the commanded position with the actuator limit.', feedback: 'This stage requires a static force for each millimeter of deflection. A position requiring more force than the actuator can deliver is unreachable in equilibrium.'},
        {text: 'Compare the demanded starting force with the actuator limit.', feedback: 'A large initial error can saturate a proportional controller even when the final equilibrium is reachable. The force required to hold the target is the decisive test.'},
        {text: 'Check whether the force can point toward the target.', feedback: 'The permitted direction helps, but the magnitude still bounds how far the spring can move.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'After assuming the actuator delivers +8 N, what would make the proposed saturated equilibrium internally consistent?',
      options: [
        {text: 'The requested force must equal exactly +8 N.', feedback: 'A saturating element also outputs +8 N for requests above its upper limit. Equality alone is too restrictive.'},
        {text: 'The request must reach or exceed +8 N.', feedback: 'Apply the plant relation to the limited force and feed the resulting position back. The request must remain on the upper branch.'},
        {text: 'The position must equal the command.', feedback: 'At zero error this proportional controller would request zero force. A nonzero residual error can maintain saturation.'},
      ],
      correct: 1,
    },
  },
  {
    week: '02', example: 1, after: 1,
    start: {
      prompt: 'Why can two zero-torque pendulum orientations have different local stability?',
      options: [
        {text: 'The upright orientation has a shorter gravity moment arm at equilibrium.', feedback: 'Both positions have zero gravity moment arm at exact equilibrium. The distinction appears when you perturb the angle.'},
        {text: 'The point mass has greater pivot inertia in the downward position.', feedback: 'Pivot inertia depends on the mass and squared length of the rod. Both remain fixed under inversion.'},
        {text: 'Gravity torque can have opposite local slopes.', feedback: 'Zero torque identifies equilibrium. Its local slope determines whether a small displacement is opposed or reinforced.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'For a small positive perturbation ξ from θ = π, released with zero velocity, which initial motion should the local model predict?',
      options: [
        {text: 'Positive acceleration away from the upright position.', feedback: 'The sine of π + ξ is approximately −ξ. The negative sign in the acceleration law then gives a positive coefficient on the perturbation.'},
        {text: 'Negative acceleration toward the upright position.', feedback: 'This would use the slope of sine near zero again. The slope at π has the opposite sign.'},
        {text: 'No acceleration until an external input is applied.', feedback: 'Exactly upright is a zero-torque equilibrium. A nonzero displacement restores the gravitational torque.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'A sensor gain H = 0.5 scales the return signal before noise n is added. Which change would exactly cancel the effect of a +1 change in command at the error junction, for any fixed physical output?',
      options: [
        {text: 'Add +0.5 to n, because H scales the feedback signal.', feedback: 'The noise enters after H has acted. A half-unit increase in noise would cancel only half the command change.'},
        {text: 'Add +1 to n, since the noise and command enter with opposite signs.', feedback: 'The error is r − (Hy + n). At fixed y, equal increases in r and n cancel without an extra sensor factor.'},
        {text: 'Add −1 to n, since noise is in the negative feedback path.', feedback: 'Decreasing n raises the error. The command and noise changes would reinforce each other in that case.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Now add a unit step to d at the plant input while the two equal positive command and noise steps arrive together. Which part of this combined forcing drives the output from zero initial conditions?',
      options: [
        {text: 'The sum of all three steps through the controller.', feedback: 'The plant disturbance enters after the controller. The command and noise terms also have opposite signs at the error junction.'},
        {text: 'Half the command step plus the full disturbance step.', feedback: 'The sensor gain acts on the measured output. It does not halve the added noise or the command.'},
        {text: 'Only the disturbance, through the closed-loop plant-input path.', feedback: 'The command and noise cancel before the controller acts. The disturbance still enters the plant and is opposed by feedback, giving P/(1 + PCH).'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 3, after: 1,
    start: {
      prompt: 'What makes a DC gain alone insufficient evidence that a step response reaches a final value?',
      options: [
        {text: 'A free oscillation could persist indefinitely.', feedback: 'The step response contains a transient selected by the initial conditions. You need evidence that this component decays before identifying a limit.'},
        {text: 'A finite DC gain always predicts zero overshoot.', feedback: 'A DC gain fixes the static scaling. It says nothing by itself about excursions during the response.'},
        {text: 'The final-value argument requires the step itself to decay to zero.', feedback: 'Stable dynamics can settle under a constant step. The relevant test is whether the response contains modes that persist or grow.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Suppose the same constant input is applied from t = 0, but the system starts at displacement one with zero velocity. Under y″ + 4y = 4, what happens?',
      options: [
        {text: 'The imaginary poles force sustained oscillation for every initial state.', feedback: 'They allow an undamped free component. Its amplitude can still be zero for the right initial conditions.'},
        {text: 'It stays at one, the forced equilibrium.', feedback: 'Substituting y = 1 and zero derivatives satisfies the equation and both starting conditions. No free motion is required.'},
        {text: 'It drifts linearly because the input has a pole at zero.', feedback: 'A constant step supplies a fixed force. The restoring term already balances it at the chosen state.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 3, after: 1,
    start: {
      prompt: 'For this cubic, what could rule out strict stability immediately without constructing the full array?',
      options: [
        {text: 'Any K greater than five because it exceeds the coefficient of s.', feedback: 'The coefficients enter the stability conditions in combinations. Comparing the constant and linear coefficients alone does not locate the upper boundary.'},
        {text: 'Any small positive K because the zero root must move to the right.', feedback: 'Near the origin the lowest terms give 5s + K ≈ 0. A small positive K first moves that root to the left.'},
        {text: 'A negative K because it forces a positive real root.', feedback: 'At zero the value is negative, while the positive cubic term dominates at large positive arguments. Continuity guarantees a positive real root.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Set K = 24. How many unstable roots follow from the first column, counting multiplicity?',
      options: [
        {text: 'Two, from two sign changes.', feedback: 'The third entry becomes −1 and the final one is positive. Both sign changes contribute to the right-half-plane count.'},
        {text: 'One, because there is one negative entry.', feedback: 'The counting rule tracks transitions between signs. A single negative flanked by positives yields two transitions.'},
        {text: 'None, because every polynomial coefficient is positive.', feedback: 'Positive coefficients exclude a positive real zero here. They still allow a complex pair in the right half-plane.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 3, after: 1,
    start: {
      prompt: 'Use unity negative feedback with positive scalar gain. What information can the high-gain asymptotes supply before you solve for a finite crossing?',
      options: [
        {text: 'They locate the exact crossing where a straight asymptote meets the imaginary axis.', feedback: 'Actual branches generally curve before approaching their asymptotes. Their finite-gain positions need the characteristic equation.'},
        {text: 'They show the finite-gain branches must stay real because all three starting poles are real.', feedback: 'Real branches can meet and then leave the real axis as a complex conjugate pair.'},
        {text: 'They show whether any branches must eventually move far into the right half-plane.', feedback: 'A branch tending to infinity along a direction with positive real projection eventually has positive real part. The asymptote alone does not locate the finite threshold.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'To locate an oscillatory crossing, let s = iω with ω nonzero. Which equation fixes its frequency independently of K?',
      options: [
        {text: 'K − 6ω² = 0.', feedback: 'This is the real-part condition. It ties the gain to a frequency but does not remove K.'},
        {text: '5 − ω² = 0.', feedback: 'The imaginary part is ω(5 − ω²). Dividing by the nonzero frequency removes the origin case and leaves no gain term.'},
        {text: '5 + ω² = 0.', feedback: 'The cubic contributes −iω³. Using a positive sign for that term would incorrectly exclude real crossing frequencies.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 3, after: 2,
    start: {
      prompt: 'Assume unity negative feedback. Why would a rule demanding zero encirclements of −1 be an unreliable stability test here?',
      options: [
        {text: 'The loop has only one pole, so a contour test requires no count.', feedback: 'Even one pole in the right half-plane changes the relation between winding number and closed-loop instability.'},
        {text: 'The open loop has an unstable pole that enters the count.', feedback: 'The winding relates the difference between unstable closed-loop and open-loop counts. They cannot both be zero for this loop.'},
        {text: 'Positive gain prevents the trajectory reaching the negative real axis.', feedback: 'At zero frequency the denominator is negative. The loop then lies on the negative real axis for every positive K.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'As ω sweeps from negative to positive through zero, which path through −3 follows from the signed frequency response?',
      options: [
        {text: 'It arrives on the upper arc and leaves on the lower arc.', feedback: 'For negative frequency the imaginary part is positive. It passes through −3 at zero and becomes negative as the frequency turns positive.'},
        {text: 'It arrives on the lower arc and leaves on the upper arc.', feedback: 'That reverses the frequency sweep. The sign of −3ω is positive before the zero-frequency crossing.'},
        {text: 'It traces the upper arc twice because the real part is even.', feedback: 'The real part repeats at opposite frequencies, but the imaginary part reverses. The second half reflects into the lower plane.'},
      ],
      correct: 0,
    },
  },
  {
    week: '08', example: 2, after: 1,
    start: {
      prompt: 'Can a positive scalar gain alone put the loop at the desired magnitude and also change its phase at exactly 6 rad/s?',
      options: [
        {text: 'It can set the magnitude, but it contributes zero phase at that frequency.', feedback: 'A positive real multiplier stretches the response vector along its ray. The network supplies the angle change.'},
        {text: 'It rotates the response as soon as the magnitude passes through unity.', feedback: 'Crossing the unit circle has no inherent phase jump. At a fixed frequency positive scaling preserves direction.'},
        {text: 'It changes the phase only if the plant magnitude is below one.', feedback: 'The angle of a positive multiplier is zero at any plant magnitude. A shifted crossover can have a different phase only because the frequency changes.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'What additional check is needed before treating the local margin as evidence for the whole loop?',
      options: [
        {text: 'No further check is needed because the selected crossing has unit magnitude.', feedback: 'This establishes a crossing at the specified frequency only. Other crossings or unstable open-loop poles can change the stability interpretation.'},
        {text: 'Only the high-frequency magnitude of the lead network.', feedback: 'That describes one component of the loop at a different frequency. It cannot account for the complete trajectory.'},
        {text: 'Look for other crossings and count unstable open-loop poles.', feedback: 'A local angular distance to −180° does not count encirclements. Verify stability with the full response and pole information.'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 1, after: 1,
    start: {
      prompt: 'The controller zero and plant pole coincide. Why keep the unreduced characteristic before checking the step response?',
      options: [
        {text: 'A cancellation always forces a nonzero step error.', feedback: 'Cancellation affects which modes appear in a given transfer. Steady tracking also depends on loop gain near zero frequency and stability.'},
        {text: 'The original controller has an integrator, so the closed loop must keep a pole at zero.', feedback: 'Feedback can move an open-loop pole. Forming the characteristic equation tests where the closed modes actually lie.'},
        {text: 'A mode hidden in one response can still affect another.', feedback: 'Inspect the mode and its stability before reducing the command path. The absence of a factor in one ratio cannot settle every response.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A disturbance now enters at the plant input after the controller. Which numerator belongs over (s + 2)(s + 4) for the transfer from this disturbance to output?',
      options: [
        {text: '4s + 8.', feedback: 'That numerator includes the controller. The disturbance bypasses it on the way to the plant, unlike the command.'},
        {text: 's.', feedback: 'The path is P/(1 + PC). Clearing the integrator puts s in the numerator, so the disturbance response retains both stable modes.'},
        {text: 's(s + 2).', feedback: 'This is the numerator of 1/(1 + PC). The disturbance enters before the plant, so its path also needs the plant factor 1/(s + 2).'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 1, after: 1,
    start: {
      prompt: 'Suppose you measure both states perfectly. What feature still limits whether feedback can influence x₂?',
      options: [
        {text: 'Neither u nor x₁ enters the x₂ equation.', feedback: 'A controller can use x₂ to alter the first state. The second state cannot respond to that change without a coupling path.'},
        {text: 'The first state has a negative natural rate.', feedback: 'An already decaying first state can still be driven. Its sign alone says nothing about the available path into the second state.'},
        {text: 'The two natural rates have different signs.', feedback: 'Positive and negative modes can coexist in a controllable system. The input direction and dynamic coupling determine what can be moved.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Now change only the second diagonal entry to −2. What becomes possible?',
      options: [
        {text: 'Both poles can now be assigned freely.', feedback: 'The second coordinate still has no control path. Its fixed pole has merely moved into the stable half-plane.'},
        {text: 'Stabilization remains impossible because rank is still one.', feedback: 'Full reachability is stronger than stabilization. A fixed mode can be tolerated if it decays by itself.'},
        {text: 'The origin can be stable with the second pole fixed.', feedback: 'With the revised rates, even zero feedback leaves both modes decaying. The input still cannot place the second pole elsewhere.'},
      ],
      correct: 2,
    },
  },
  {
    week: '11', example: 3, after: 1,
    start: {
      prompt: 'Assume the cart and its observer otherwise use the same dynamics. Why can an estimate begin to diverge even with a perfect measurement at this instant?',
      options: [
        {text: 'The measurement must have a nonzero offset whenever the actuator saturates.', feedback: 'The actuator and sensor report different quantities. A force limit does not imply an instantaneous error in the state measurement.'},
        {text: 'The observer predicts motion from a different applied force.', feedback: 'The current states match, but different force inputs can give different derivatives. A zero innovation at one instant cannot prevent that.'},
        {text: 'Observer feedback must be zero for the entire saturated interval.', feedback: 'The innovation starts at zero here. It can become nonzero as soon as the predicted and actual states separate.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose a revision sends the observer a fixed assumed limit of 5 N while the cart still receives 3 N. What is the new initial true-minus-estimated velocity-error rate, from equal states?',
      options: [
        {text: '0 m/s².', feedback: 'A limiter with a different threshold still supplies the wrong applied-force estimate. The two dynamics must use matching inputs to remove this term.'},
        {text: '+1 m/s².', feedback: 'The cart receives less force than the observer assumes. Its velocity therefore begins to fall behind the estimate under the stated subtraction order.'},
        {text: '−1 m/s².', feedback: 'The force discrepancy is now 3 − 5 = −2 N. Dividing by the shared 2 kg mass gives the signed error rate.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 2, after: 1,
    start: {
      prompt: 'Assume the controller uses the most recent available sample without prediction. What extra information do you need to advance a loop with one full sample of delay?',
      options: [
        {text: 'Only the current sample, since the open plant is an integrator.', feedback: 'The plant state alone does not encode which command has already been prepared for this interval.'},
        {text: 'The next measured position at the end of the interval.', feedback: 'That would use a future value. The delayed controller acts on an earlier observation.'},
        {text: 'The prior sample or its stored pending command.', feedback: 'The new state depends on the current position and a control action computed one clock earlier. That memory adds a state to the closed loop.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'For the delayed loop let xₖ₊₁ = xₖ − 1.2xₖ₋₁. Which shortcut rules out both poles being strictly inside the unit circle?',
      options: [
        {text: 'Their product is 1.2, so at least one magnitude must exceed one.', feedback: 'The characteristic polynomial is monic with constant term 1.2. Two magnitudes below one would have a product below one.'},
        {text: 'Their sum is one, so both magnitudes must equal one.', feedback: 'The sum places no such restriction. Two real poles of 0.4 and 0.6 would also sum to one and both decay.'},
        {text: 'The delayed coefficient is negative, so both modes must grow.', feedback: 'Its sign alone cannot decide stability. A smaller feedback coefficient with the same sign can give a decaying pair.'},
      ],
      correct: 0,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'For unity negative feedback with additive measurement noise, which signal path is relevant to the force demanded from the actuator?',
      options: [
        {text: 'The controller acting on the net comparison error.', feedback: 'The controller processes the sensor error after feedback has responded. Its force per unit sensor error depends on both C and S.'},
        {text: 'The controller acting on the true position change alone.', feedback: 'The measurement combines true motion and sensor noise. Even if the mechanism barely moves, the controller can react strongly to the noise itself.'},
        {text: 'The controller acting on the raw sensor error alone.', feedback: 'This ignores the feedback response. The comparison node also receives the actual motion produced by the controller.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A separate requirement caps sinusoidal command ripple at 1 N peak. Approximately what maximum sensor error amplitude would meet this limit at the given frequency?',
      options: [
        {text: '0.0250 mm.', feedback: 'This would produce 50 × 1.02 × 0.025 = 1.275 N of command ripple. The physical position response cannot set the force allowance alone.'},
        {text: '0.0196 mm.', feedback: 'A 1 N allowance divided by 50 × 1.02 N/mm gives the largest permitted sensor amplitude under this linear model.'},
        {text: '0.0200 mm.', feedback: 'This uses controller gain alone. The measured sensitivity slightly above one pushes the predicted command to 1.02 N.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'Which test could establish that a proposed arrival deadline is impossible for every controller under the stated model?',
      options: [
        {text: 'Simulate a proportional controller and check whether it misses the band.', feedback: 'One controller can be slower than another. A failed trial by itself does not bound every possible command history.'},
        {text: 'Integrate the largest attainable positive velocity over the available time.', feedback: 'At positive b, every allowable command gives a velocity bounded by the one at maximum input. Its integral bounds how far the axis can go.'},
        {text: 'Check the initial acceleration predicted by a linear feedback model.', feedback: 'This axis model limits velocity directly. An initial acceleration estimate for one controller cannot establish a displacement ceiling for every admissible input.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the actuator holds u = 0 during the first 0.020 s while the disturbance acts throughout. What is the largest displacement possible by 0.10 s?',
      options: [
        {text: '0.632 mm.', feedback: 'This accounts for 0.080 s at maximum velocity but overlooks the small negative drift during the initial hold.'},
        {text: '0.790 mm.', feedback: 'This assumes the actuator is available for the entire deadline. The hold removes a fifth of the possible driven travel.'},
        {text: '0.630 mm.', feedback: 'The initial drift is −0.002 mm. The remaining 0.080 s can add at most 0.632 mm, leaving 0.630 mm.'},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
