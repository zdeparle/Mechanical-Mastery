import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 2, after: 2,
    start: {
      prompt: 'Why does the point mass at the longer arm need a squared distance when you account for its contribution to the rocker’s inertia?',
      options: [
        {text: 'Its angular speed increases in proportion to its distance from the pivot.', feedback: 'Every station on the rigid rocker shares one angular speed. Linear speed increases with distance.'},
        {text: 'Kinetic energy depends on the square of linear speed.', feedback: 'Equating the translational kinetic energy with an equivalent rotational term produces a mass times arm squared.'},
        {text: 'Its static weight acts through a longer moment arm.', feedback: 'Gravity is excluded in this horizontal motion. A static moment would also carry a single power of arm length.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Switch to x = 0.30θ as the coordinate. How should the angular stiffness and inertia coefficients be transformed to preserve the same energies?',
      options: [
        {text: 'Divide both by 0.30².', feedback: 'Substitute θ = x/0.30 and the same relation for rates into the two quadratic energies. The common scaling preserves the frequency.'},
        {text: 'Multiply both by 0.30².', feedback: 'That transformation goes from displacement coefficients to angular coefficients. Expressing angle in terms of displacement requires the inverse.'},
        {text: 'Divide only the inertia by 0.30².', feedback: 'The spring’s deflection also depends on the chosen coordinate. Leaving the angular stiffness unchanged would mix unlike energy descriptions.'},
      ],
      correct: 0,
    },
  },
  {
    week: '02', example: 1, after: 2,
    start: {
      prompt: 'At the positive release displacement, which observation would contradict the unforced spring and damper model?',
      options: [
        {text: 'An initial acceleration away from equilibrium.', feedback: 'The damper initially sees zero speed. The spring alone accelerates the mass back toward equilibrium.'},
        {text: 'An instant of zero damping force despite nonzero spring force.', feedback: 'The initial velocity is zero. A viscous damper can exert zero force at the same instant that the spring stores elastic energy.'},
        {text: 'A positive displacement persisting for a short time.', feedback: 'Finite acceleration changes velocity gradually. The mass cannot jump from its starting displacement to the other side.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Why can an envelope based on 10 mm be useful when the initial displacement is only 8 mm?',
      options: [
        {text: 'The mass first travels from 8 mm out to 10 mm.', feedback: 'Its initial acceleration is inward. The envelope is an upper bound on magnitude, and the initial phase need not attain it.'},
        {text: 'The missing 2 mm represents an equilibrium offset.', feedback: 'Both terms decay toward the same zero equilibrium. Combining them shifts the phase of the oscillation while preserving that equilibrium.'},
        {text: 'The envelope bounds all phases of the oscillation.', feedback: 'The amplitude of 8 cos + 6 sin is √(8² + 6²). The decaying bound controls all later peaks even when the waveform starts inside it.'},
      ],
      correct: 2,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'What change to a mass–spring–damper model could leave its entire unforced trace unchanged for the same initial displacement and velocity?',
      options: [
        {text: 'Increase only the stiffness and damping by one common factor.', feedback: 'The acceleration term would retain its original coefficient. Both stiffness and damping relative to mass would change.'},
        {text: 'Multiply only mass and stiffness by one common factor.', feedback: 'The undamped frequency would stay fixed. With c unchanged, the decay rate would change.'},
        {text: 'Multiply mass, stiffness and damping by the same positive factor.', feedback: 'Every term of the homogeneous equation gets the same multiplier. Dividing it out restores the original motion.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose the static check were unavailable. Which alternative would distinguish these two models without needing a calibrated displacement offset?',
      options: [
        {text: 'Collect ten more cycles of the same unforced decay.', feedback: 'A longer ideal record can refine the two ratios, but both candidates share those ratios.'},
        {text: 'Measure the velocity jump from a known impulse.', feedback: 'The momentum change fixes mass times the velocity jump. At different masses, one calibrated impulse gives different jumps.'},
        {text: 'Measure the damped period at half the release displacement.', feedback: 'In these linear models the period is amplitude independent. Both candidates predict the same period at either release.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 1, after: 1,
    start: {
      prompt: 'At a fixed forcing amplitude, what observation tells you whether the steady displacement can be mostly opposite in phase to the force?',
      options: [
        {text: 'The viscous term is positive.', feedback: 'Positive damping contributes a quadrature term. Its sign alone cannot tell you on which side of 90° the lag lies.'},
        {text: 'The inertial stiffness mω² exceeds the spring stiffness k.', feedback: 'The real part of dynamic stiffness becomes negative. With positive damping the displacement lag then lies between 90° and 180°.'},
        {text: 'The static deflection under the peak force is positive.', feedback: 'Static deflection omits oscillatory inertia. It does not fix the sign of the dynamic in-phase component.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A calculator returns −41.6° for the arctangent of 200 divided by −225. Why is that unsuitable as the positive displacement lag?',
      options: [
        {text: 'The ratio loses the quadrant of the vector.', feedback: 'The negative ratio says their signs differ. Here the real part is negative and the imaginary part positive, placing the stiffness vector in quadrant II. The displacement lags the force by that angle.'},
        {text: 'It uses peak quantities where RMS values are needed.', feedback: 'A common scaling changes no phase angle. The problem lies in the signs of the two components.'},
        {text: 'It omits a mandatory 90° shift for displacement.', feedback: 'The dynamic stiffness already relates force directly to displacement. A further differentiation or integration is unnecessary.'},
      ],
      correct: 0,
    },
  },
  {
    week: '05', example: 1, after: 1,
    start: {
      prompt: 'One probe is fixed to the support and watches the mass. A second watches the mass from a stationary laboratory frame. Which data would let you recover the second probe’s sinusoid from the first?',
      options: [
        {text: 'The relative motion and the support motion with a shared time reference.', feedback: 'Absolute displacement equals the sum of instantaneous relative and support displacements. Their phase relationship matters.'},
        {text: 'Only the peak magnitudes of the support and relative motions, added directly.', feedback: 'Peaks need not occur together. Their sum is an upper bound unless the components are in phase.'},
        {text: 'The relative displacement divided by the damping ratio.', feedback: 'Damping affects the response to the base. A change of reference frame still requires adding the base displacement with the correct phase.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The base reaches its positive peak. Given a purely imaginary relative-to-base ratio in steady motion, what are the relative and absolute displacements at that instant?',
      options: [
        {text: 'Relative +1.00 mm and absolute +1.40 mm.', feedback: 'This assumes simultaneous peaks. A purely imaginary ratio puts the motions a quarter cycle apart.'},
        {text: 'Relative −1.00 mm and absolute −0.60 mm.', feedback: 'A negative imaginary ratio is a quarter-cycle shift. An opposite peak would require a negative real ratio.'},
        {text: 'Relative zero and absolute +0.40 mm.', feedback: 'The relative motion crosses zero as the base peaks. At that instant the mass and support have equal displacement from their own equilibrium positions.'},
      ],
      correct: 2,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'In an end view of the shaft, the two labeled unbalance vectors appear to cancel. What information has this projection lost that matters for bearing reactions?',
      options: [
        {text: 'The two angular positions relative to one another.', feedback: 'The end view retains their angular separation. It shows the two unbalance vectors pointing in opposite directions.'},
        {text: 'The magnitude of each mass-radius product.', feedback: 'Each given unbalance can be drawn at its own magnitude in the end plane. Its axial station remains unspecified in that view.'},
        {text: 'The distance between the force application planes.', feedback: 'Even if the vector sum vanishes, parallel forces at different axial stations can produce a bending couple.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If you take moments about the point on the shaft halfway between the planes, how do the two rotating forces contribute?',
      options: [
        {text: 'Their moments cancel because the forces are opposite.', feedback: 'The position vectors are also opposite. Reversing both vectors leaves their cross product unchanged.'},
        {text: 'Each contributes 0.75 N·m in the same sense.', feedback: 'Each force acts at a 0.15 m axial distance. Both moment vectors point the same way as the pair turns.'},
        {text: 'Each contributes 1.50 N·m in the same sense.', feedback: 'The full spacing belongs to a moment taken about either force plane. At the midpoint each arm is half as long.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 2, after: 2,
    start: {
      prompt: 'The rectangular load falls to zero in a step, with no impulse at the switching instant. Which quantities must pass continuously into the free motion?',
      options: [
        {text: 'Both displacement and velocity.', feedback: 'A bounded jump in force changes acceleration. Over a vanishing interval it cannot supply a finite jump in momentum or displacement.'},
        {text: 'Displacement and acceleration, with a jump in velocity.', feedback: 'Changing velocity discontinuously would require an impulse. Removing a finite force can change acceleration immediately.'},
        {text: 'Velocity and acceleration, with displacement returning to zero.', feedback: 'The spring retains its extension at release. Its restoring force continues to act when the external load disappears.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The displacement equals the static value when the force is removed. Why can the free motion travel farther in the same direction?',
      options: [
        {text: 'The spring force vanishes when the applied force ends.', feedback: 'The spring is extended and pulls back. Its force begins slowing the mass immediately.'},
        {text: 'The equilibrium stays shifted by the old load.', feedback: 'The external force has ended, so the free equilibrium returns to the unloaded position.'},
        {text: 'The mass still carries positive velocity and kinetic energy.', feedback: 'It keeps advancing while the spring slows it. At the turning point this kinetic energy has become additional spring energy.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 1, after: 2,
    start: {
      prompt: 'Suppose the entire square-wave record is shifted in time without changing its levels or periods. Which harmonic property is guaranteed to survive?',
      options: [
        {text: 'Every sine coefficient keeps its original sign.', feedback: 'The phase reference moves relative to each harmonic. A half-period shift reverses the signs of all odd components.'},
        {text: 'The magnitude at each harmonic stays fixed.', feedback: 'A time shift changes phase while leaving the magnitude of each complex Fourier coefficient unchanged.'},
        {text: 'Every cosine coefficient remains zero.', feedback: 'The odd symmetry used to remove cosine terms depends on where time zero is chosen. A shift can rotate sine content into cosine content.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The expression gives a fundamental amplitude greater than 8 N. Is that compatible with the stated force levels?',
      options: [
        {text: 'Yes, other harmonics can oppose the fundamental near its peak.', feedback: 'At one quarter of a period the fundamental sine is +1 and the third-harmonic sine is −1. Their partial cancellation is part of the reconstruction.'},
        {text: 'No, each harmonic must lie between the waveform levels.', feedback: 'The bound applies to the total waveform. A single Fourier component can exceed it while the remaining components compensate.'},
        {text: 'No, a larger amplitude proves the force has a nonzero mean.', feedback: 'Equal positive and negative durations force zero mean. The first harmonic coefficient comes from a separate projection.'},
      ],
      correct: 0,
    },
  },
  {
    week: '09', example: 2, after: 2,
    start: {
      prompt: 'Assume a frictionless horizontal track and no external force. Which quantity helps you predict whether the carriages can come to rest together?',
      options: [
        {text: 'The spring force on the leading carriage.', feedback: 'That force depends on separation. It can exchange momentum between the two carriages, but it cannot change their total momentum.'},
        {text: 'The natural period of relative motion.', feedback: 'The period tells you how relative motion repeats. Common translation can continue through any number of relative cycles.'},
        {text: 'The total linear momentum of the pair.', feedback: 'The spring forces cancel in a balance on both carriages. Their nonzero initial momentum rules out simultaneous rest.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the second velocity changes to −0.30 m/s at launch and the spring is still relaxed, which response follows?',
      options: [
        {text: 'A pure rigid translation at 0.30 m/s.', feedback: 'The launch momenta cancel. There is no initial center-of-mass velocity to sustain translation.'},
        {text: 'Vibration with a fixed center of mass.', feedback: 'Opposite equal speeds match the nonzero-frequency mode, and the two equal masses have zero total momentum.'},
        {text: 'A rigid drift superposed on a relative vibration.', feedback: 'A drifting contribution would require nonzero total momentum. The opposite velocities project only onto the relative shape here.'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 1, after: 1,
    start: {
      prompt: 'A reviewer adds the actuator readings and uses that sum to predict excitation of every mode. For which modal displacement would the sum alone measure virtual work per unit coordinate?',
      options: [
        {text: 'Both actuator points move one unit in the same direction.', feedback: 'Each force then acts through the same signed virtual displacement. The generalized force is their sum for this normalization.'},
        {text: 'The two points move equal distances in opposite directions.', feedback: 'The work terms then enter with opposite signs. You need the difference between the force readings.'},
        {text: 'Only the first point moves.', feedback: 'The second force does no virtual work for such a displacement. Its reading should carry zero weight.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Keep the first actuator at +3 N but let a calibration error reduce the second to +2.7 N. What does the differential mode now receive with the stated shape normalization?',
      options: [
        {text: 'Zero, since both forces still point the same way.', feedback: 'Common direction alone cannot cancel the differential projection. Exact cancellation also needs equal magnitudes.'},
        {text: '5.7 N, the total delivered force.', feedback: 'This sum belongs to the common mode. The second coordinate has a negative weight in the differential shape.'},
        {text: '+0.3 N, a small unintended modal force.', feedback: 'The shape weights the first force by +1 and the second by −1. Their mismatch survives in that projection.'},
      ],
      correct: 2,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'Suppose a harmonic force acts on the primary with a fixed base. If the primary’s forced displacement vanishes at the tuning frequency under this nonzero drive, what can still move?',
      options: [
        {text: 'Neither mass, since the primary is stationary.', feedback: 'A stationary pair supplies no oscillating spring force to balance the external drive. Primary cancellation does not imply a motionless attachment.'},
        {text: 'The absorber mass on its spring.', feedback: 'Motion relative to the fixed primary supplies a time-varying force. The tuned attachment can sustain that particular response at its own frequency.'},
        {text: 'Only the spring between the primary and ground.', feedback: 'With a fixed base and zero primary displacement, that spring has no alternating extension. The auxiliary branch must carry the drive.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Without solving the quadratic numerically, where must its two positive frequency roots lie relative to ω₀?',
      options: [
        {text: 'Both above ω₀ because adding the absorber increases stiffness.', feedback: 'The determinant expression is positive at λ = 0 and negative at λ = 1. It must already have crossed zero below the tuning point.'},
        {text: 'Both below ω₀ because adding the absorber increases mass.', feedback: 'The positive leading term eventually dominates at large λ. Starting from a negative value at one, the expression must cross again above it.'},
        {text: 'One on either side of ω₀ because the polynomial changes sign twice.', feedback: 'The expression is positive at zero, negative at one and positive again for large λ. Taking positive square roots preserves that ordering.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 1, after: 2,
    start: {
      prompt: 'Assume the Euler–Bernoulli bending-energy model with ideal simple supports. Which condition makes this smooth trial shape admissible for a displacement-based Rayleigh estimate?',
      options: [
        {text: 'It has zero slope at each support.', feedback: 'Simple supports allow rotation. The trial actually has nonzero slopes of opposite sense at its two ends.'},
        {text: 'It has zero curvature at each support.', feedback: 'Its curvature is a nonzero constant. The moment-free end condition belongs to the exact equilibrium solution and need not be imposed on a trial displacement here.'},
        {text: 'Both ends have zero deflection.', feedback: 'The support constraints fix displacement but allow rotation. The smooth shape respects those constraints and has finite bending energy.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Someone multiplies the trial shape by four to make its midpoint value one. How should the estimated natural frequency change?',
      options: [
        {text: 'It should stay fixed because stiffness and mass both gain the same factor of sixteen.', feedback: 'The squared curvature enters bending energy and the squared shape enters kinetic energy. Their ratio is invariant to a common shape scale.'},
        {text: 'It should rise by a factor of four because the curvature rises fourfold.', feedback: 'Scaling curvature increases the stiffness numerator, but the kinetic-energy integral also changes.'},
        {text: 'It should fall by a factor of four because the generalized mass rises sixteenfold.', feedback: 'That would compare two normalizations while holding the generalized stiffness fixed. It scales with the same square factor as mass.'},
      ],
      correct: 0,
    },
  },
  {
    week: '13', example: 2, after: 2,
    start: {
      prompt: 'For a small positive time delay in the displacement channel only, how should the unwrapped measured displacement phase compare with its phase on a synchronized clock?',
      options: [
        {text: 'Extra lag, because the measured peaks occur later.', feedback: 'Replacing time by t minus the delay subtracts angular frequency times delay from the phase.'},
        {text: 'It should show a lead because the force channel is earlier.', feedback: 'The force provides the reference. A delayed displacement peak moves to a later time relative to that reference.'},
        {text: 'It should be unchanged because the steady amplitude stays fixed.', feedback: 'A pure delay preserves magnitude but shifts the time of every cycle. Phase is sensitive to that shift.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'At 50 Hz a repeat still shows 18° of extra lag instead of the value predicted by a fixed 2 ms delay. What can you conclude?',
      options: [
        {text: 'The original timing measurement proves the mechanical model at both frequencies.', feedback: 'Matching the lag at 25 Hz was only one check. A different frequency tests how that discrepancy scales.'},
        {text: 'A fixed 2 ms delay alone cannot explain both discrepancies.', feedback: 'Doubling frequency doubles the phase due to a fixed delay. An observed 18° at 50 Hz corresponds to 1 ms on the small-lag branch.'},
        {text: 'The 50 Hz measurement proves there was no channel delay.', feedback: 'Several effects can combine in the measured phase. A mismatch with the delay-only prediction cannot remove independent timing evidence.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'Two mounting points move in a common mode with equal displacement at every instant. Why would a damper between them have a different effect than a damper from one point to ground?',
      options: [
        {text: 'The connecting damper sees twice the common velocity.', feedback: 'A two-terminal damper responds to the velocity difference. Adding the velocities would apply the opposite-motion geometry.'},
        {text: 'The connecting damper receives the same speed as a grounded one.', feedback: 'That comparison would require the second attachment to remain fixed. Here it follows the first.'},
        {text: 'The connecting damper sees no relative speed.', feedback: 'Its ends move together, so it dissipates no energy in the common mode. A ground connection would see the point’s actual speed.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'With the same physical damper attached from the first point to ground, what fraction of the original added damping coefficient would the opposite mode retain?',
      options: [
        {text: '25%.', feedback: 'The element velocity changes from twice the modal speed to the modal speed. Dissipated power varies with the square of that velocity.'},
        {text: '50%.', feedback: 'The physical velocity halves. The modal coefficient comes from dissipated power and therefore scales with the square of that change.'},
        {text: '100%.', feedback: 'The physical coefficient stays the same. The attachment geometry changes how much motion the damper experiences in this mode.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
