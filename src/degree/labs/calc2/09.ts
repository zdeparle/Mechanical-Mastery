import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  title: 'Does a four-angle scan capture the opening?',
  question:
    'A supplier models a shaped port with four radius readings. Additional readings are available halfway between them. Can the coarse scan support a minimum open-area requirement?',
  predict:
    'All radii are positive. Interpolate radius linearly with angle between consecutive stations. A second scan adds a reading halfway through each interval, always above the coarse interpolation. Predict the sign of refined area minus coarse area. Would the mean radius alone determine the area?',
  context: [
    t(
      'The port is star-shaped about a fixed origin. Each ray from that origin meets the edge once. Measure angle counterclockwise from the positive horizontal axis. The 360° row closes the record by repeating the initial radius.',
    ),
    t(
      'Between consecutive stations interpolate radius linearly in angle. A sector of angular width h radians with end radii a and b has area equal to one half the integral of squared radius. Use the angular model rather than joining Cartesian points by straight chords.',
      String.raw`A_{ab}=\frac12\int_0^h\left(a+\frac{b-a}{h}u\right)^2du`,
    ),
    t(
      'Start with the four 90° intervals. Require every additional midpoint measurement to differ from the coarse interpolation by no more than 0.30 mm. Then rebuild with all eight intervals and assess a separate 345 mm² minimum area under the refined interpolation.',
    ),
  ],
  record: {
    title: 'Radius measured from the port datum',
    method:
      'The synthetic scan samples a closed radial profile on a uniform angular grid. Angles are exact and radii are rounded to 0.1 mm. The closing radius repeats the same observation. Reserve 45°, 135°, 225° and 315° as checks before using the refined model.',
    columns: ['Angle (°)', 'Radius (mm)'],
    rows: [
      [0, 10],
      [45, 12],
      [90, 12],
      [135, 12],
      [180, 10],
      [225, 10],
      [270, 8],
      [315, 10],
      [360, 10],
    ],
  },
  tasks: [
    num(
      'Compute the largest absolute radius residual among the four reserved stations using only the coarse interpolation.',
      'Largest residual',
      'mm',
      1,
      0.0005,
      'At each midpoint the linear interpolation predicts the mean of the two bounding radii.',
      [
        t(
          'Coarse predictions at the reserved angles are 11, 11, 9 and 9 mm. The measured values are 12, 12, 10 and 10 mm.',
        ),
        t('All four measured-minus-predicted values are +1 mm. The largest absolute residual is 1 mm.'),
      ],
      'The closure at 360° introduces no independent fifth midpoint.',
      [[2, 'Two millimeters is the change between some coarse endpoints, not the midpoint residual.']],
    ),
    num(
      'Integrate the four coarse intervals to find the modeled area to two decimals.',
      'Coarse area',
      'mm²',
      (304 * Math.PI) / 3,
      0.0055,
      'Expand the square and integrate each power of the local angle. Convert 90° to π/2 radians.',
      [
        t('The quadratic integrates to an endpoint expression.', String.raw`A_{ab}=\frac{h}{6}(a^2+ab+b^2)`),
        t(
          'The endpoint sums are 364, 364, 244 and 244 mm². Multiplying their total by π/12 gives about 318.35 mm².',
        ),
      ],
      'The circle from the mean coarse radius would have area 100π mm², slightly below the integrated result.',
      [[100 * Math.PI, 'Averaging the radii and then squaring loses the variation of radius over the turn.']],
    ),
    num(
      'Recompute area from every interval and subtract the coarse estimate. Give the signed increase to two decimals.',
      'Refined minus coarse',
      'mm²',
      (31 * Math.PI) / 3,
      0.0055,
      'Use h = π/4 for the complete record and include the interval to 360° exactly once.',
      [
        t('The eight endpoint sums total 2680 mm². The refined area is 2680π/24 ≈ 350.81 mm².'),
        t('Subtracting 318.3481 mm² gives an increase of about 32.46 mm².'),
      ],
      'Every positive midpoint residual widens the region relative to the coarse interpolation.',
      [[(-31 * Math.PI) / 3, 'Subtract the coarse result from the refined result, in that order.']],
    ),
    decide(
      'What conclusion about the scan is supported?',
      [
        [
          'The coarse model is adequate because the first and last readings match.',
          'A repeated endpoint checks closure while supplying no new interior information.',
        ],
        [
          'Eight measured directions guarantee the minimum physical area for every possible profile.',
          'An unobserved indentation could lie between rays.',
        ],
        [
          'The coarse interpolation fails its check. The refined area supports the threshold under the specified model.',
          'The residual criterion and the modeled area answer different questions.',
        ],
      ],
      2,
      'Separate the evidence about coarse interpolation from the assumed behavior between refined rays.',
      [
        t('The 1 mm residuals exceed 0.30 mm. The eight-interval estimate exceeds 345 mm².'),
        t('Neither calculation independently constrains all geometry between the sampled rays.'),
      ],
      'A denser independent scan or a verified curvature limit would address unresolved shape variation.',
    ),
  ],
  report: assignment(
    'Qualify the digital area estimate',
    'Under the refined piecewise-linear radius model, accept the estimate only if its lower bound after rounding is at least 345 mm². State whether the same conclusion holds without the interpolation assumption.',
    [
      'Derive the sector expression and reconcile the two total areas.',
      'Bound the area from the ±0.05 mm radius rounding intervals.',
      'Report the percentage shortfall of the coarse area relative to the refined estimate and propose a further sampling check.',
    ],
    [
      t(
        'Integrating the square converts each interval to h(a² + ab + b²)/6. The two areas are about 318.35 and 350.81 mm².',
      ),
      t(
        'All radii are positive, so each sector increases with both endpoints. Decreasing every radius by 0.05 mm gives about 347.52 mm². Increasing them all gives about 354.12 mm². The refined model passes its rounding screen.',
      ),
      t(
        'The coarse estimate is about 9.25% below the refined value. The bound excludes interpolation error. Reserve another scan displaced by 22.5° to test the model before drawing stronger conclusions about the physical opening.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Calculus Volume 2, 7.4 · Area and Arc Length in Polar Coordinates',
      'https://openstax.org/books/calculus-volume-2/pages/7-4-area-and-arc-length-in-polar-coordinates',
      'Derive the area as a sum of thin sectors with angular increments in radians.',
    ),
  ],
} satisfies Investigation
