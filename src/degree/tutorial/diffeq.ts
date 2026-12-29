import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 3, after: 1,
    start: {
      prompt: 'A slope field shows a horizontal tangent at the initial point. What does that observation establish?',
      options: [
        {text: 'The solution must stay on the horizontal axis', feedback: 'The observed tangent gives one slope at one time. Continuing that tangent as a solution would require another argument.'},
        {text: 'Every differentiable solution through the point starts with zero slope', feedback: 'The right side evaluates to zero there, whatever the later trajectory.'},
        {text: 'A trajectory leaving zero must have an infinite initial slope', feedback: 'Any solution of the stated equation through zero has a finite specified derivative there.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Someone proposes waiting at zero until time a, then following (t − a)². What checks the join in this first-order equation?',
      options: [
        {text: 'Both branches must have the same second derivative', feedback: 'The equation requires a first derivative. The second derivative can jump without violating it.'},
        {text: 'Only the two function values must agree', feedback: 'A corner could join continuous pieces with different slopes, failing the equation at the join.'},
        {text: 'Both values and both one-sided slopes must match the zero state and its prescribed slope', feedback: 'The quadratic starts flat at t = a, with value and slope both zero.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 1, after: 1,
    start: {
      prompt: 'When the carriage slows to 2 m/s, which comparison can you make without solving either time history?',
      options: [
        {text: 'The two decelerations are still equal', feedback: 'Their initial agreement used a particular speed. The drag force changes as speed falls.'},
        {text: 'The linear drag gives twice the braking magnitude', feedback: 'Its magnitude decreases with speed and is now below the constant value.'},
        {text: 'The linear drag gives half the braking magnitude', feedback: 'At this speed the drag law gives −1 m/s² while constant braking still gives −2 m/s².'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'For drag alone, compare the times from 4 to 2 m/s and from 2 to 1 m/s.',
      options: [
        {text: 'The times are equal', feedback: 'Each interval removes half the current speed. Dividing v′ by v gives the same fractional rate throughout.'},
        {text: 'The second takes half as long', feedback: 'That would follow from a constant deceleration, where time scales with speed lost.'},
        {text: 'The second takes twice as long', feedback: 'The initial braking magnitude halves, but so does the speed change required.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'Assume instantaneous mixing, with the withdrawal at tank concentration c. Which balance keeps track of the increasing liquid volume V?',
      options: [
        {text: 'Differentiate Vc and equate it to 4(0.08) − 2c in kg/min', feedback: 'The product is the solute inventory. Its rate includes changes in concentration and volume.'},
        {text: 'Differentiate c and equate it to 4(0.08) − 2c in kg/min', feedback: 'The right side is a mass rate. Concentration rate has an extra inverse-volume unit.'},
        {text: 'Set Vc′ equal to 4(0.08) − 2c in kg/min', feedback: 'This leaves out the inventory change cV′ as the tank fills.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Why does the concentration-difference equation contain a 4 in the numerator even though the net inflow is only 2 L/min?',
      options: [
        {text: 'The outlet carries pure water', feedback: 'The outlet is fully mixed and carries solute with it.'},
        {text: 'The concentration difference is twice the solute concentration', feedback: 'This identity holds only at a special concentration, not throughout the fill.'},
        {text: 'The mixed outflow removes solute and volume in the same proportion', feedback: 'Expanding the inventory derivative cancels the outlet term against its volume contribution. Feed drives the concentration change.'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 3, after: 1,
    start: {
      prompt: 'What must the acceleration be at the release instant?',
      options: [
        {text: '+6 in normalized units', feedback: 'This keeps only the velocity term and uses the wrong side of the equation.'},
        {text: '−21 in normalized units', feedback: 'The damping and restoring terms initially oppose the positive displacement and velocity.'},
        {text: '−15 in normalized units', feedback: 'This includes the displacement term alone, as if the initial velocity were zero.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The initial velocity is positive even though both rates are negative. What must that imply about the coefficients?',
      options: [
        {text: 'The faster exponential has a negative coefficient', feedback: 'Two nonnegative weights could only give a negative initial slope. The fast term must overcome the slow term’s slope.'},
        {text: 'The slower exponential has a negative coefficient', feedback: 'Then the fast coefficient would exceed 3 and its negative slope would dominate.'},
        {text: 'Both coefficients are negative', feedback: 'Their sum must equal the positive initial displacement.'},
      ],
      correct: 0,
    },
  },
  {
    week: '05', example: 2, after: 1,
    start: {
      prompt: 'What should a proposed solution do during the first small positive time interval?',
      options: [
        {text: 'Remain at zero until the forcing changes sign', feedback: 'At release the drive already has its largest positive value.'},
        {text: 'Move with a nonzero initial slope', feedback: 'The initial speed is zero, even though the acceleration is nonzero.'},
        {text: 'Start quadratically upward', feedback: 'At t = 0 the equation gives y″ = 6, so the leading displacement is 3t².'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose the trial were At cos(3t) instead. What would go wrong when applying the differential operator?',
      options: [
        {text: 'The entire result would vanish', feedback: 'The extra factor t contributes derivative terms even though cosine alone solves the free equation.'},
        {text: 'The surviving term would be proportional to sine', feedback: 'Differentiating the product twice leaves −6A sin(3t), which cannot match a cosine drive.'},
        {text: 'The surviving cosine would still have a factor t', feedback: 'The terms containing t cancel against the restoring term.'},
      ],
      correct: 1,
    },
  },
  {
    week: '06', example: 1, after: 2,
    start: {
      prompt: 'A transform calculation gives a zero right side because the differential equation is homogeneous. Which condition disproves the resulting zero transform?',
      options: [
        {text: 'The initial displacement is 2', feedback: 'A zero trajectory would already miss the prescribed starting position before any decay.'},
        {text: 'The free response should approach zero', feedback: 'A zero trajectory would satisfy this late-time condition. The conflict lies in the starting data.'},
        {text: 'Both characteristic roots have negative real part', feedback: 'Stable roots allow the zero solution as well as decays. Their signs alone do not fix initial amplitudes.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'What would fail if the minus sign on the faster exponential were replaced by a plus?',
      options: [
        {text: 'Only the initial slope', feedback: 'The two amplitudes at zero would now add to 4, missing the prescribed value too.'},
        {text: 'Both initial values', feedback: 'The altered formula gives y(0) = 4 and y′(0) = −5 even though it solves the same differential equation.'},
        {text: 'The differential equation itself', feedback: 'Either sign multiplies a free solution. Their sum still satisfies the linear homogeneous equation.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 1, after: 1,
    start: {
      prompt: 'Assume the strike is an ideal impulse, with spring and damper forces bounded over its shrinking duration. Which quantity receives the +2 N·s directly?',
      options: [
        {text: 'The fixture’s kinetic energy', feedback: 'Impulse has momentum units. The energy change also depends on the incoming speed.'},
        {text: 'The fixture’s signed momentum', feedback: 'Time-integrated force gives the momentum change, so the incoming momentum must be included.'},
        {text: 'The fixture’s displacement', feedback: 'An impulse creates a finite velocity jump here. There is no finite time to accumulate a position jump.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Immediately after the strike, what is the acceleration from the free equation?',
      options: [
        {text: 'Zero because the fixture is at equilibrium position', feedback: 'At that position the spring force vanishes, but the damper still acts.'},
        {text: '+4.2 m/s² because the strike was positive', feedback: 'After the impulse the damper opposes the now-positive velocity.'},
        {text: '−4.2 m/s² from damping alone', feedback: 'The damper exerts −12 × 0.7 N. Dividing by 2 kg gives the initial free acceleration.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 1, after: 1,
    start: {
      prompt: 'Does the cooler body have to begin cooling just because its initial excess is positive?',
      options: [
        {text: 'Yes, the term −3y is negative', feedback: 'The other term in y′ brings heat from the hotter body and can exceed this loss.'},
        {text: 'Yes, both initial excesses are positive', feedback: 'Both can be above room temperature while heat passes from one body to the other.'},
        {text: 'No, y′ initially equals +12 K/min', feedback: 'The contributions 2 × 12 and −3 × 4 give a net gain for the cooler body.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If both excesses start 2 K higher, how does their difference evolve compared with the original run?',
      options: [
        {text: 'It follows the identical curve', feedback: 'The initial difference and its independent decay rate are unchanged.'},
        {text: 'It starts the same but decays more slowly', feedback: 'The difference equation contains no term involving the raised mean.'},
        {text: 'It starts 4 K higher', feedback: 'The sum increases by 4 K. Subtraction cancels the two equal increments.'},
      ],
      correct: 0,
    },
  },
  {
    week: '09', example: 2, after: 1,
    start: {
      prompt: 'Use θ′ = v and v′ = −sin θ − 0.4v, with θ measured from downward. Why might a local linearization near θ = 0 be insufficient here?',
      options: [
        {text: 'The starting angle is already a quarter turn from downward', feedback: 'A small-angle approximation near the bottom cannot reliably compare this motion with a barrier at π.'},
        {text: 'The damping term changes sign at the upright angle', feedback: 'Its sign depends on velocity. There is no damping sign switch at a specific angle.'},
        {text: 'The angular velocity must vanish at the top', feedback: 'A trajectory with sufficient energy can pass the upright position at nonzero speed.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The start is below the energy barrier. Which further check would rule out passage?',
      options: [
        {text: 'The speed decreases monotonically at every time', feedback: 'Kinetic energy can rise as potential energy falls. The total is what matters.'},
        {text: 'The pendulum reaches the bottom in finite time', feedback: 'A barrier argument does not require computing any arrival time.'},
        {text: 'The energy cannot grow during the motion', feedback: 'An initial deficit rules out passage only if the dynamics cannot supply enough additional energy.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 2, after: 2,
    start: {
      prompt: 'Why is a single power xʳ a promising trial even before constructing a series?',
      options: [
        {text: 'The coefficients are constant', feedback: 'The first two terms have variable coefficients in x, despite their simple powers.'},
        {text: 'Each differentiation loses a power restored by its coefficient', feedback: 'The three terms all reduce to multiples of xʳ, so one algebraic condition can cancel them.'},
        {text: 'Every solution is analytic at zero', feedback: 'The coefficient of the highest derivative vanishes there. Fractional powers can occur.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the solution and its first derivative both have to stay bounded as x approaches zero. What remains?',
      options: [
        {text: 'Only the zero solution', feedback: 'The surviving positive power has derivative proportional to x^(−0.8), unbounded for a nonzero coefficient.'},
        {text: 'Any multiple of the positive power', feedback: 'Its value tends to zero, but that does not bound its slope.'},
        {text: 'A mixture of the two powers that cancels their slopes', feedback: 'The powers diverge at different rates, and the negative-power term already violates the value condition.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 1, after: 1,
    start: {
      prompt: 'Why might specifying values at two different endpoints fail to pin down two integration constants?',
      options: [
        {text: 'A second-order equation always needs a slope at x = 0', feedback: 'Two endpoint values often suffice if they impose independent constraints.'},
        {text: 'The endpoints are too far apart for a sine solution', feedback: 'The sine and cosine solutions exist over the whole interval.'},
        {text: 'The two endpoint equations can constrain the same combination of constants', feedback: 'Their independence depends on the solution values at the chosen endpoints.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Replace the far endpoint π with π/2 and prescribe y(π/2) = b. How many solutions then satisfy the same first condition?',
      options: [
        {text: 'None unless b is zero', feedback: 'That restriction occurred at a node of sine. The revised endpoint is an antinode.'},
        {text: 'Exactly one for each b', feedback: 'At π/2 the sine factor is one, so the remaining amplitude equals b.'},
        {text: 'Infinitely many for every b', feedback: 'An arbitrary amplitude no longer survives the second condition.'},
      ],
      correct: 1,
    },
  },
  {
    week: '12', example: 2, after: 1,
    start: {
      prompt: 'Before integrating, how do the two halves of the profile contribute to the second sine coefficient?',
      options: [
        {text: 'They reinforce because the profile is symmetric', feedback: 'The profile repeats under reflection, but the second sine mode changes sign.'},
        {text: 'They cancel because only the sine factor changes sign at reflection', feedback: 'Pair x with 1 − x. Their profile values match while sin(2πx) reverses.'},
        {text: 'They vanish separately because both ends are fixed', feedback: 'Inside each half the integrand has a definite sign and is generally nonzero.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'On the next integration by parts, why does the new boundary term vanish?',
      options: [
        {text: 'It contains sin(nπx) at x = 0 and x = 1', feedback: 'The antiderivative of cosine is proportional to sine, which vanishes at those endpoints.'},
        {text: 'It contains 1 − 2x at both endpoints', feedback: 'That factor is +1 and −1 there. It vanishes only at the midpoint.'},
        {text: 'The cosine of nπ always vanishes', feedback: 'For integer n it equals +1 or −1, never zero.'},
      ],
      correct: 0,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'Assume a uniform rod with positive constant diffusivity α, no internal generation and no lateral loss. What does insulation impose at the ends?',
      options: [
        {text: 'Zero spatial temperature gradient', feedback: 'The conductive flux normal to each end vanishes, even as the end temperature evolves.'},
        {text: 'Zero time derivative of temperature', feedback: 'No heat crosses the boundary, but a tip can still exchange heat with the adjacent rod.'},
        {text: 'Equal temperatures at the two tips', feedback: 'The endpoints can differ initially while both have zero outward flux.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The left tip begins warmer than the mean. Could it still warm up briefly under this initial profile?',
      options: [
        {text: 'No, a warm endpoint must cool immediately', feedback: 'The mean does not determine the local curvature that drives diffusion.'},
        {text: 'No, insulation keeps its temperature fixed', feedback: 'Insulation fixes the spatial derivative. The second derivative still drives the time change.'},
        {text: 'Yes, the curvature at x = 0 is positive', feedback: 'In units of (π/L)² the two contributions are −12 and +16. Their sum makes the initial time derivative positive.'},
      ],
      correct: 2,
    },
  },
  {
    week: '14', example: 3, after: 1,
    start: {
      prompt: 'Which temporal factor lets a standing mode start from zero displacement with a positive midpoint velocity? Take a positive modal multiplier.',
      options: [
        {text: 'cos(ωt)', feedback: 'The cosine is already one at release and its derivative vanishes.'},
        {text: '−sin(ωt)', feedback: 'It starts at zero but moves downward for a positive multiplier and frequency.'},
        {text: 'sin(ωt)', feedback: 'Its value vanishes and its initial slope is positive, allowing the velocity to set its scale.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the wave speed doubles at fixed length and unchanged initial velocity, how does the midpoint response change?',
      options: [
        {text: 'The amplitude doubles and the first peak comes sooner', feedback: 'A faster oscillation needs less displacement to produce the same peak speed.'},
        {text: 'Both the amplitude and the time to the first peak halve', feedback: 'The angular frequency doubles. Amplitude times frequency is fixed by the initial velocity, and a quarter cycle takes half as long.'},
        {text: 'The amplitude stays fixed and the first peak comes later', feedback: 'A fixed initial displacement could fix a cosine amplitude. Here the initial velocity sets a sine amplitude instead.'},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
