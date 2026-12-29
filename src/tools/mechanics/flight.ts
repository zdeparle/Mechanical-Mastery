import type { Tool, Values } from '../types'
import { gravity, projectileY, radians } from '../../rigs/physics'
import { amount, checked, examples, field, reading, share } from './common'

const inputs = [
  field('speed', 'Launch speed', 'm/s', 25, 'For a drop from rest, enter zero.'),
  field(
    'angle',
    'Launch angle',
    '°',
    45,
    'Measure from the horizontal. Use −90° to 90°, with upward angles positive.',
  ),
  field(
    'height',
    'Height above landing surface',
    'm',
    0,
    'Measure the vertical distance down to the receiving surface.',
  ),
  field(
    'gravity',
    'Gravity magnitude g',
    'm/s²',
    gravity,
    'The lab uses 9.81 m/s². The standard gravity example uses 9.80665 m/s².',
  ),
]

function solve(v: Values) {
  const speed = amount(v.speed, 'Launch speed', 1, 'nonnegative')
  const h = amount(v.height, 'Launch height', 1, 'nonnegative')
  const g = amount(v.gravity, 'Gravity magnitude')
  const theta = amount(v.angle, 'Launch angle', 1, 'signed')
  if (Math.abs(theta) > 90)
    throw new RangeError('Use an angle from −90° to 90° measured from the horizontal.')
  // A complementary angle keeps a vertical drop exactly vertical while
  // retaining horizontal travel immediately to either side of the limit.
  const vx = checked(
    speed * (Math.abs(theta) > 45 ? Math.sin(radians(90 - Math.abs(theta))) : Math.cos(radians(theta))),
    speed !== 0 && Math.abs(theta) < 90,
  )
  const vy = checked(speed * Math.sin(radians(theta)), speed !== 0 && theta !== 0)
  const fall = checked(Math.SQRT2 * Math.sqrt(g) * Math.sqrt(h), h > 0)
  const downward = checked(Math.hypot(vy, fall), vy !== 0 || h > 0)
  const noFlight = h === 0 && vy <= 0
  // Rationalize the positive root when launched downwards. Direct subtraction
  // would lose the entire flight for a fast release close to the surface.
  const time = noFlight ? 0 : checked(vy < 0 ? h / (downward / 2 - vy / 2) : vy / g + downward / g, true)
  const atTop = vy > 0 ? checked(vy / g, true) : 0
  // In extreme scales t² may overflow or disappear even with a finite
  // rise. Average upward velocity over the climb is exactly vy/2.
  const y = projectileY(h, vy, atTop, g)
  const top = checked(
    atTop ** 2 < 2 ** -1022 || !Number.isFinite(y) ? h + (vy / 2) * atTop : y,
    h > 0 || vy > 0,
  )
  const range = checked(vx * time, vx !== 0 && time !== 0)
  const impact = checked(Math.hypot(vx, downward), speed !== 0 || h > 0)
  const readings = [
    reading('range', 'Horizontal range', 'm', range),
    reading('apex', 'Maximum height', 'm', top, 'Measured from the landing surface.'),
    reading('flight-time', 'Time to contact', 's', time),
    reading('apex-time', 'Time to maximum height', 's', atTop),
    reading('horizontal', 'Horizontal velocity', 'm/s', vx, 'Constant throughout the flight.'),
    reading('vertical', 'Initial vertical velocity', 'm/s', vy),
    reading('contact-vertical', 'Vertical velocity at contact', 'm/s', -downward),
    reading('contact-speed', 'Speed at contact', 'm/s', impact),
  ]
  function explain() {
    if (noFlight)
      return 'The parcel already touches the landing surface. It has no upward velocity to lift it clear, so contact occurs at time zero.'
    if (speed === 0) return 'The parcel starts at rest. The release angle has no effect on a vertical drop.'
    if (vy === 0)
      return 'The parcel leaves horizontally. Height and gravity set the fall time. Doubling the belt speed doubles the range.'
    if (vy < 0)
      return 'The parcel is already descending when it leaves the chute. It reaches its maximum height at release and lands sooner than a drop from rest.'
    const vertical = vx === 0 ? ' A vertical launch has zero horizontal range.' : ''
    if (!h)
      return (
        'Launch and landing are level. The descent takes as long as the climb, and the speed at contact matches the launch speed.' +
        vertical
      )
    const up = share(atTop, time)
    return (
      (up && up !== '50%' ? 'The climb takes about ' + up + ' of the flight time. ' : '') +
      'The parcel falls farther than it rises. Doubling the time to the top would miss the last part of the descent.' +
      vertical
    )
  }
  return { readings, interpretation: explain() }
}

export const flight: Tool = {
  id: 'projectile-calc',
  title: 'Projectile motion',
  lesson: '01-04',
  prompt: 'How far from the end of a chute will the parcel land?',
  search:
    'projectile calculator trajectory range parabolic free fall gravity ballistic flight time apex maximum height horizontal vertical launch angle impact velocity',
  cases: [
    {
      id: 'flight',
      label: 'Flight to a level surface',
      inputs,
      solve,
      equation: String.raw`\begin{aligned}
    v_x&=v_0\cos\theta & v_y&=v_0\sin\theta\\
    x(t)&=v_xt & y(t)&=h+v_yt-gt^2/2
    \end{aligned}`,
      setup:
        'Track a point from x = 0 and height h above a horizontal surface at y = 0. Right and up are positive. Gravity acts downward. The flight ends on first contact after release, or immediately if there is no lift-off.',
      reasoning: [
        'Split the launch speed into horizontal and vertical components. At 20 m/s and 30° the vertical component is 10 m/s. The horizontal component is about 17.32 m/s.',
        'Locate the highest point by setting vertical velocity to zero. A rising parcel with that 10 m/s component reaches the top after about 1.02 s at g = 9.81 m/s². A descending parcel starts at its highest point.',
        'Solve y(t) = 0 and take the descending contact. At equal launch and landing heights, that rising parcel flies for about 2.04 s and travels 35.31 m. For a raised chute, keep the height term in the equation.',
      ],
      limits:
        'Air drag, spin, moving receivers and impacts before the landing surface are excluded. The model ends at contact. It predicts neither rebound nor how the parcel deforms.',
      examples: examples(inputs, [
        [
          'Launch and catch at the same level',
          { speed: 20, angle: 30 },
          'How does the time to the top compare with the total time in the air?',
        ],
        [
          'Horizontal chute',
          { speed: 3, angle: 0, height: 1.25 },
          'If the belt speed doubles, will the parcel stay in the air any longer?',
        ],
        [
          'Descending chute',
          { speed: 3, angle: -30, height: 1.25 },
          'When is the parcel highest if it leaves the chute moving downward?',
        ],
        [
          'Drop from rest',
          { speed: 0, angle: 0, height: 4.905 },
          'How far can a released parcel fall in one second at this gravity?',
        ],
        [
          'Straight up',
          { speed: 12, angle: 90, height: 1.25 },
          'Can the flight time increase while the horizontal range drops to zero?',
        ],
        [
          'Standard gravity',
          { gravity: 9.80665 },
          'Compare with the starting launch. Does rounding gravity to 9.81 m/s² change the range by more than a centimeter?',
        ],
      ]),
    },
  ],
  sources: [
    {
      label: 'OpenStax University Physics I §4.3 · projectile motion',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion',
    },
    {
      label: 'OpenStax University Physics I §3.5 · free fall',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall',
    },
    {
      label: 'NIST Guide to the SI, Appendix B.9 · standard gravity',
      url: 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9',
    },
  ],
}
