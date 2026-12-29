import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 4, after: 1,
    start: {
      prompt: 'A controller logs position only at the one-second boundaries. What other kind of instant could hide the leftmost position here?',
      options: [
        {text: 'A time when acceleration first reaches its maximum.', feedback: 'Constant acceleration fills the entire powered second. It does not identify the turn.'},
        {text: 'An interior time when velocity changes from negative to positive.', feedback: 'Position falls while velocity is negative and rises once it is positive. The minimum can fall between reports.'},
        {text: 'A time when the coasting speed is largest.', feedback: 'During a constant-speed coast, position is monotone or constant. Its extremes are available at the endpoints.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'How can the schedules finish at the same speed yet give different displacements?',
      options: [
        {text: 'Coasting resets the velocity to zero.', feedback: 'With zero acceleration the carriage keeps the velocity it had at entry to the coast.'},
        {text: 'Delaying acceleration makes its velocity change smaller.', feedback: 'The acceleration and its duration are identical. Its integral over time is unchanged.'},
        {text: 'The coast uses a different velocity in each schedule.', feedback: 'Its duration stays fixed. Changing the entry velocity alters the area under the velocity graph during that second.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 4, after: 1,
    start: {
      prompt: 'What horizontal motion should a camera fixed to the accelerating nozzle attribute to the airborne drop?',
      options: [
        {text: 'A decreasing relative velocity starting at +0.60 m/s.', feedback: 'In the floor frame only the nozzle continues to accelerate horizontally. Subtract its growing velocity.'},
        {text: 'A constant relative velocity of +0.60 m/s.', feedback: 'That would hold for a nozzle coasting after release. The given nozzle keeps accelerating.'},
        {text: 'An increasing relative velocity starting at +2.60 m/s.', feedback: 'The sum 2.60 m/s is the launch value in the floor frame. The nozzle camera already moves with the carriage.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The flight lasts one second. When the drop first matches the nozzle’s horizontal velocity, where is the drop horizontally?',
      options: [
        {text: 'At the nozzle, because the velocity difference is zero.', feedback: 'A zero rate of change of separation need not imply zero separation.'},
        {text: 'At its greatest forward separation from the nozzle.', feedback: 'The relative velocity begins positive and then becomes negative. Their equality marks the turn in relative position.'},
        {text: 'Behind the nozzle, because the nozzle is accelerating.', feedback: 'The drop spends the entire interval before equality gaining on the nozzle. It has accumulated a positive lead.'},
      ],
      correct: 1,
    },
  },
  {
    week: '03', example: 3, after: 1,
    start: {
      prompt: 'Imagine lowering the moving pulley by 1 cm while the ideal cable stays taut. What must happen to the horizontal span at the cart?',
      options: [
        {text: 'It lengthens by 2 cm.', feedback: 'Two vertical spans already lengthen. More horizontal length would increase total cable length.'},
        {text: 'It shortens by 1 cm.', feedback: 'That would accommodate just one changing vertical span. Both spans follow the moving pulley.'},
        {text: 'It shortens by 2 cm.', feedback: 'Each vertical span gains 1 cm. The horizontal span must release their combined length.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Why can a small cart have a substantial effect on load acceleration in the equations shown?',
      options: [
        {text: 'It accelerates at 2a and both cable spans pull the pulley.', feedback: 'The cart’s mass enters the load equation once through the motion constraint and again through the two supporting tensions.'},
        {text: 'The cable has to accelerate twice its own mass.', feedback: 'The ideal cable carries no inertia in this model. The moving cart supplies the extra inertial demand.'},
        {text: 'The cart’s weight is added to the hanging weight.', feedback: 'The cart’s weight is supported vertically by the track. Only its horizontal acceleration enters the cable balance.'},
      ],
      correct: 0,
    },
  },
  {
    week: '04', example: 2, after: 1,
    start: {
      prompt: 'At the top of the loop, what is the direction of a nonzero force that the inside surface can exert on the bead?',
      options: [
        {text: 'Upward because the track supports the bead.', feedback: 'The track sits above the bead at the top. Its one-sided contact can only press away from that surface.'},
        {text: 'Downward toward the center of the loop.', feedback: 'At this point both inward contact and weight point downward. They contribute to the same radial acceleration.'},
        {text: 'Horizontally opposite the instantaneous motion.', feedback: 'A smooth track has no tangential friction force in the given model.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'What would a negative value of N mean when testing a proposed speed?',
      options: [
        {text: 'The assumed circular path would need an unavailable pull.', feedback: 'Gravity alone supplies more inward acceleration than the proposed circular motion requires. A pushing contact cannot correct that excess.'},
        {text: 'Contact switches into an outward push of that magnitude.', feedback: 'Changing the sign reverses the modeled direction, but the track has only one active contact side.'},
        {text: 'The bead reverses its tangential velocity.', feedback: 'The sign issue concerns radial acceleration. The radial equation contains speed squared, so it cannot determine travel direction.'},
      ],
      correct: 0,
    },
  },
  {
    week: '05', example: 4, after: 2,
    start: {
      prompt: 'The slide moves left at constant speed. Which observation tells you when this particular motor supplies mechanical energy to it?',
      options: [
        {text: 'The slide’s acceleration becomes positive.', feedback: 'The dynamometer maintains zero acceleration. Individual forces can exchange power while their sum vanishes.'},
        {text: 'The motor force points to the right.', feedback: 'Rightward force on a leftward-moving slide absorbs mechanical energy from the slide.'},
        {text: 'The motor force points to the left.', feedback: 'Force and velocity then have the same sign. Their product is positive for this motor.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Both mechanical triangles have area magnitude 45 J. Why keep them separate in the electrical ledger?',
      options: [
        {text: 'The average speed differs between the triangles.', feedback: 'The slide stays at the same signed velocity throughout the test.'},
        {text: 'Power conversion has a different efficiency in each direction.', feedback: 'Producing 45 J requires more electrical input, and absorbing 45 J returns only part of it to the supply.'},
        {text: 'The dynamometer reverses at the force zero.', feedback: 'The force changes sign, but the velocity command remains fixed. The switch is in energy direction.'},
      ],
      correct: 1,
    },
  },
  {
    week: '06', example: 2, after: 2,
    start: {
      prompt: 'What should be true at an interior turning point reached from the left without friction?',
      options: [
        {text: 'Potential energy equals the original total energy.', feedback: 'A turn has zero speed. With no dissipation all the starting energy must then be stored as potential energy.'},
        {text: 'The potential must have zero slope.', feedback: 'A nonzero slope can provide precisely the acceleration that reverses motion at a turning point.'},
        {text: 'The kinetic and potential energies must be equal.', feedback: 'An equal split would leave positive kinetic energy for either launch speed. Motion would continue.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'At the higher launch speed, suppose the remaining speed near the end is proportional to the distance still to go. What would each successive halving of that distance take?',
      options: [
        {text: 'Half the time of the previous halving.', feedback: 'The length halves, but the speeds at corresponding positions halve as well.'},
        {text: 'Twice the time of the previous halving.', feedback: 'This would require speed to drop faster than distance. A proportional law reduces both by the same factor.'},
        {text: 'The same time as the previous halving.', feedback: 'With speed proportional to the remaining gap, each equal fractional reduction takes a fixed time.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 4, after: 1,
    start: {
      prompt: 'A grain leaves vertically relative to the moving hopper. What horizontal velocity does it have in the ground frame at that instant?',
      options: [
        {text: 'Zero in the ground frame.', feedback: 'A vertical release relative to the hopper leaves the grain’s existing horizontal motion intact.'},
        {text: 'The hopper’s instantaneous ground velocity.', feedback: 'There is no relative horizontal launch component. The grain still carries horizontal momentum away.'},
        {text: 'The negative of the hopper’s velocity.', feedback: 'Reversal would require an additional horizontal impulse during release.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the cable were removed and discharge stayed vertical relative to the hopper. What would the shrinking mass do to hopper speed?',
      options: [
        {text: 'Speed would rise as the same momentum is shared by less mass.', feedback: 'The departing grains remove momentum in proportion to the mass lost. The remaining hopper does not retain the whole initial momentum.'},
        {text: 'Speed would fall as grains carried momentum away.', feedback: 'They carry away exactly their share at the common velocity. There is no horizontal relative impulse to slow the remainder.'},
        {text: 'Speed would remain constant through release.', feedback: 'The reduction in hopper momentum is accounted for by the escaping mass at the same speed. No horizontal acceleration is needed.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 4, after: 1,
    start: {
      prompt: 'Just after release, what would be missing from a tension estimate based on the hanging weight alone?',
      options: [
        {text: 'A downward friction force on the hanging load.', feedback: 'The resistance is applied as a torque to the drum. The hanging mass has only tension and weight in this model.'},
        {text: 'A separate upward force supplied directly by the motor.', feedback: 'The drive acts through the cable. Treating it as a second load force would count the transmission twice.'},
        {text: 'The force needed to change the load’s velocity.', feedback: 'A stationary initial state does not require zero acceleration. The cable can provide a net upward force.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A colleague wants one rotational equation. What equivalent inertia should represent the translating load at the drum?',
      options: [
        {text: 'mR²', feedback: 'Substitute the cable speed Rω in the translational kinetic energy. Its coefficient of ω²/2 is mR².'},
        {text: 'm/R²', feedback: 'Dividing by radius squared is used in the opposite direction when reflecting a rotational inertia into a linear mass.'},
        {text: 'mR', feedback: 'One radius converts cable force to moment. A second radius connects the linear acceleration to angular acceleration.'},
      ],
      correct: 0,
    },
  },
  {
    week: '09', example: 4, after: 1,
    start: {
      prompt: 'At the first instant, which way does friction act on the disk and how does it tend to turn it in a floor frame?',
      options: [
        {text: 'Rightward, tending to turn it counterclockwise.', feedback: 'The belt moves right under the disk. A rightward force at the bottom gives a positive counterclockwise moment.'},
        {text: 'Leftward, tending to turn it clockwise.', feedback: 'That describes the opposing horizontal contact force on the belt. The disk is initially slower than the belt.'},
        {text: 'Rightward, tending to turn it clockwise.', feedback: 'The force direction is correct. Its point of application is below the center, reversing the moment from a force applied at the top.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Which comparison detects the end of sliding on this moving surface?',
      options: [
        {text: 'Center velocity against belt velocity.', feedback: 'The center and the instantaneous bottom material point have different velocities while the disk spins.'},
        {text: 'Bottom-point velocity against belt velocity.', feedback: 'No slip requires zero relative velocity where the bodies meet. Both translation and spin contribute there.'},
        {text: 'Bottom-point velocity against zero in the floor frame.', feedback: 'Zero would be the matching speed for stationary ground. Here the belt itself has a nonzero floor velocity.'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 4, after: 1,
    start: {
      prompt: 'Treat the bar and the added weight as one body. Which external force can supply a horizontal component opposing the smooth stop’s push?',
      options: [
        {text: 'The normal force at the horizontal floor.', feedback: 'This normal is vertical. Horizontal equilibrium needs another contact component.'},
        {text: 'The normal force from the added weight.', feedback: 'The added weight contributes a vertical gravitational force to the complete bar-and-weight system.'},
        {text: 'Static friction at the foot.', feedback: 'The smooth stop pushes horizontally. Floor friction is the only other horizontal force on the complete system.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Sliding the added weight toward the top changes which part of the equilibrium test?',
      options: [
        {text: 'The maximum friction rises as more weight moves upward.', feedback: 'The floor still supports all 180 N vertically. The static friction ceiling stays fixed.'},
        {text: 'The required friction grows while its ceiling stays fixed.', feedback: 'The weight gains a longer horizontal arm about the foot. A larger stop reaction is needed and the floor must balance it.'},
        {text: 'The required friction falls as the weight moves closer to the stop.', feedback: 'Its distance from the stop decreases, but the moment to balance about the foot increases.'},
      ],
      correct: 1,
    },
  },
  {
    week: '11', example: 1, after: 1,
    start: {
      prompt: 'Before calculating, which sign should the potential-energy increase have when the payload rises against gravity?',
      options: [
        {text: 'Negative because gravitational potential remains negative.', feedback: 'The final potential can still be negative while being less negative than its initial value.'},
        {text: 'Positive because the outward displacement opposes gravity.', feedback: 'Gravity performs negative work on the rising body. The change in its potential energy has the opposite sign.'},
        {text: 'Zero if the payload starts and ends at rest.', feedback: 'Equal endpoint speeds establish zero change in kinetic energy. Potential still depends on radius.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'How does holding the surface value of g fixed affect the work estimate over the ascent?',
      options: [
        {text: 'It gives an upper bound.', feedback: 'The actual inward field weakens at every larger radius. Each slice above the surface costs less per kilogram per meter.'},
        {text: 'It gives a lower bound.', feedback: 'A lower bound would use the weakest field along the ascent, which occurs at the upper endpoint.'},
        {text: 'It gives the exact average by radial symmetry.', feedback: 'Spherical symmetry fixes the direction. The inverse-square magnitude still varies with distance from the center.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 4, after: 2,
    start: {
      prompt: 'At the instant of maximum positive displacement in a sinusoidal steady response, what is true of the damping force and acceleration?',
      options: [
        {text: 'Damping force vanishes while acceleration points back toward equilibrium.', feedback: 'Velocity is zero at the crest. Sinusoidal acceleration is −Ω² times displacement.'},
        {text: 'Both vanish because the stage stops there.', feedback: 'Only velocity must vanish at the turning point. Nonzero acceleration reverses the motion.'},
        {text: 'Acceleration vanishes while damping force is largest.', feedback: 'Those conditions apply at a zero crossing, where the magnitude of velocity is greatest.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Which timing comparison can separate the two candidates without computing the exact phase of either one?',
      options: [
        {text: 'Check whether the lag exceeds one full period.', feedback: 'The measured lag is explicitly within the same cycle. Both possible responses also fit within one period.'},
        {text: 'Test whether the displacement peak comes after the force peak.', feedback: 'Both positive-damping candidates lag the force. Just knowing the order leaves both signs possible.'},
        {text: 'Test whether the lag exceeds one quarter period.', feedback: 'A quarter cycle places force at zero when displacement peaks. The side of that crossing reveals the sign of k − mΩ².'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 4, after: 1,
    start: {
      prompt: 'At one location the line moves upward. What extra information can separate the two traveling-wave contributions at that instant?',
      options: [
        {text: 'The sign of the upward velocity alone.', feedback: 'That sign describes material motion. Either traveling direction can lift the line at the chosen instant.'},
        {text: 'The sum of the two vertical velocities.', feedback: 'This is the upward velocity already available. It gives the same equation a second time.'},
        {text: 'The local slope together with wave speed.', feedback: 'For opposite wave directions the slope enters with opposite signs, providing a second independent relation.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'In a right-traveling profile y = f(x − ct), how does a positive slope affect the vertical motion at fixed x?',
      options: [
        {text: 'The material point is moving downward.', feedback: 'As the profile moves right, the point samples smaller arguments of f. Positive slope then means falling displacement.'},
        {text: 'The material point is moving upward.', feedback: 'That sign would occur on a positive slope of a left-traveling profile at this point.'},
        {text: 'The material point has zero vertical velocity.', feedback: 'A nonzero local slope on a moving profile generally gives nonzero vertical motion even when the horizontal coordinate stays fixed.'},
      ],
      correct: 0,
    },
  },
  {
    week: '14', example: 4, after: 2,
    start: {
      prompt: 'Why can the pressure RMS change with microphone position in a lossless uniform duct?',
      options: [
        {text: 'The medium’s characteristic impedance falls toward the pressure minimum.', feedback: 'The given density and propagation speed are constant. The change comes from superposition at the microphone.'},
        {text: 'The incident and reflected waves change relative phase.', feedback: 'As the microphone moves the two phases change oppositely. Coherent pressures can reinforce or partly cancel.'},
        {text: 'The reflected wave steadily loses energy along the duct.', feedback: 'The model excludes attenuation. Spatial minima need no energy loss.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'What must a power comparison do with the two individual RMS pressures A and B?',
      options: [
        {text: 'Take B/A as the reflected power fraction.', feedback: 'That is the pressure-amplitude ratio. Power for a traveling plane wave depends quadratically on pressure.'},
        {text: 'Use the square of the measured minimum divided by the measured maximum squared.', feedback: 'Those measured extremes are combinations A − B and A + B. They are not the two traveling components.'},
        {text: 'Square their ratio B/A for the reflected power fraction.', feedback: 'The traveling components share the same impedance. That common factor cancels when their pressure squares are compared.'},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
