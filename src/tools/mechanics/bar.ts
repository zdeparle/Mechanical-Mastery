import type { Tool, Values } from '../types'
import { axial, transitionGap } from '../../rigs/physics'
import { absent, amount, attention, checked, examples, field, reading, share } from './common'

const inputs = [
  field('force', 'Axial force F', 'kN', 15, 'Pull for positive force. Push for negative force.'),
  field('diameter', 'Bar diameter d', 'mm', 12, 'Use the original diameter of a solid round bar.'),
  field('length', 'Original length L', 'm', 2),
  field('modulus', 'Young’s modulus E', 'GPa', 200),
  field(
    'yield',
    'Yield strength Sᵧ',
    'MPa',
    250,
    'Use a positive strength for the direction of loading. The practice materials use illustrative values.',
  ),
  field(
    'target',
    'Required factor of safety',
    '',
    2,
    'Use 1 or more. The comparison covers first yield alone.',
  ),
]

function solve(v: Values) {
  const F = amount(v.force, 'Axial force', 1000, 'signed')
  const d = amount(v.diameter, 'Bar diameter', 0.001)
  const L = amount(v.length, 'Original length')
  const E = amount(v.modulus, 'Young’s modulus', 1e9)
  const Y = amount(v.yield, 'Yield strength', 1e6)
  const target = amount(v.target, 'Required factor of safety', 1, 'signed')
  if (target < 1) throw new RangeError('The required factor of safety must be at least 1.')
  const A = checked((Math.PI * d ** 2) / 4, true)
  const k = checked(axial(E, A, L), true)
  const stress = checked(F / A, F !== 0)
  const demand = Math.abs(stress)
  const strain = checked(stress / E, F !== 0)
  if (strain <= -1)
    throw new RangeError(
      'The linear model would shorten the rod by its entire length or more. Check the force, section and modulus. Use a deformation model appropriate to the material.',
    )
  const change = checked(F / k, F !== 0)
  const allowed = checked(Y / target, true)
  const limit = checked(allowed * A, true)
  const yieldGap = transitionGap(demand, Y)
  const excess = yieldGap > 0
  const threshold = transitionGap(demand, allowed)
  const note = excess ? 'Elastic extrapolation beyond first yield. The actual change is unknown.' : undefined
  const readings = [
    reading('stress', 'Signed normal stress', 'MPa', checked(stress / 1e6, F !== 0)),
    reading('strain', 'Linear strain', 'με', strain * 1e6, note),
    reading('change', 'Linear change in length', 'mm', change * 1000, note),
    F === 0
      ? absent(
          'factor',
          'Factor of safety against yield',
          '',
          'At zero stress, yield strength divided by stress magnitude has no finite value.',
        )
      : reading('factor', 'Factor of safety against yield', '', checked(Y / demand, true)),
    reading('area', 'Original section area', 'mm²', A * 1e6),
    reading('allowed', 'Stress limit at required factor', 'MPa', checked(allowed / 1e6, true)),
    reading(
      'capacity',
      'Force limit at required factor',
      'kN',
      checked(limit / 1e3, true),
      'Magnitude for axial yield alone.',
    ),
  ]
  const verdict =
    threshold === 0
      ? 'The yield factor meets the requirement exactly.'
      : threshold > 0
        ? 'The yield factor falls short of the requirement.'
        : 'The yield factor exceeds the requirement.'
  const fraction = share(F, limit)
  const load = F > 0 ? 'pull' : 'push'
  const size = fraction ? 'The ' + load + ' is about ' + fraction + ' of the force limit. ' : ''
  const why =
    F < 0
      ? ' Compression makes the strain negative. The factor uses stress magnitude.'
      : yieldGap < 0 && threshold > 0
        ? ' The bar is still below yield. A higher E alone would reduce extension without raising the yield factor.'
        : yieldGap === 0
          ? ' The stress has reached first yield.'
          : !excess
            ? ' Changing the length scales the extension while leaving the stress unchanged.'
            : ''
  const interpretation =
    F === 0
      ? 'The bar carries no axial force. Its linear length change is zero. The required factor still sets a force limit.'
      : size + verdict + why
  const caution = attention(
    excess &&
      'The force exceeds the yield load. Linear strain and length change cannot predict the actual deformation. Use the stress–strain curve for this material.',
    !excess &&
      Math.abs(strain) >= 0.01 &&
      'The predicted strain reaches at least 1%. Check whether the small-strain elastic model still describes this material.',
    F < 0 &&
      'A rod in compression can buckle before reaching yield. Stability depends on unsupported length, end restraints and bending stiffness.',
  )
  return { readings, interpretation, caution }
}

export const bar: Tool = {
  id: 'stress',
  title: 'Axial stress and factor of safety',
  lesson: '05-01',
  prompt: 'Can a tie rod stay elastic and still miss its required factor of safety?',
  search:
    'stress calculator strain safety factor FoS tension tensile compression yield strength Hooke modulus elongation axial bar rod circular cross section shortening',
  cases: [
    {
      id: 'round-bar',
      label: 'Solid round bar',
      inputs,
      solve,
      equation: String.raw`\begin{aligned}
      A&=\pi d^2/4 & \sigma&=F/A\\
      \epsilon&=\sigma/E & \Delta L&=FL/(AE)\\
      n&=S_y/|\sigma| & |F|_{\rm lim}&=AS_y/n_{\rm req}
    \end{aligned}`,
      setup:
        'Pull is positive. Push is negative. Apply a centered axial load through a uniform section. Use small elastic strains and a yield strength for the load direction. The material examples are illustrative.',
      reasoning: [
        'In the A36 example, a 12 mm bar has about 113.1 mm² of area. Divide the 15,000 N pull by that area. Each newton per square millimeter is one megapascal, so the stress is about 132.6 MPa.',
        'Divide the signed stress by E in matching units. At 200 GPa the strain is about 663 microstrain. Over 2 m that adds about 1.33 mm.',
        'Compare the stress magnitude with the yield strength divided by the required factor. At 250 MPa and a factor of 2, the limit is 125 MPa. The example bar misses the requirement even though it has yet to yield.',
      ],
      limits:
        'Verify the actual grade, treatment, direction and temperature before using any property. Holes, threads and eccentric loading can increase local stress. Buckling, fatigue and time-dependent creep need separate models.',
      examples: examples(inputs, [
        ['A36 steel · example', {}, 'Why can a bar with stress below 250 MPa still miss a factor of 2?'],
        [
          '304 stainless · example',
          { modulus: 193, yield: 215, length: 0.06, force: -10 },
          'If you reverse the force on this spacer, which readings change sign?',
        ],
        [
          '6061-T6 aluminum · example',
          { modulus: 69, yield: 276 },
          'Compare this tie with the A36 example. Which has the larger yield factor, and which stretches farther?',
        ],
        [
          'Ti-6Al-4V · example',
          { modulus: 114, yield: 880, force: -15 },
          'Would a high yield factor settle the stability of this long pushrod?',
        ],
        [
          'Annealed copper · example',
          { modulus: 117, yield: 70, force: 10 },
          'Which results would require data beyond the elastic slope?',
        ],
        [
          'C260 brass · example',
          { modulus: 110, yield: 200, force: 8, length: 0.5 },
          'If you double this length, does the force limit change with the extension?',
        ],
        [
          'ABS · example',
          { modulus: 2.3, yield: 40, force: 1, length: 0.2 },
          'Is the immediate elongation enough to specify the position after a month under load?',
        ],
        [
          'Nylon 6/6 · example',
          { modulus: 2.9, yield: 82, force: 1, length: 0.2 },
          'Compare with the ABS example. Why can the stresses match while the strains differ?',
        ],
        [
          'Unload the tie',
          { force: 0 },
          'Which ratio becomes undefined when the last of the axial force disappears?',
        ],
      ]),
    },
  ],
  sources: [
    {
      label: 'University of Illinois · axial deformation and stiffness',
      url: 'https://mechref.engr.illinois.edu/sol/axial.html',
    },
    {
      label: 'Purdue ME 323 · normal stress and factor of safety (PDF)',
      url: 'https://www.purdue.edu/freeform/me323/wp-content/uploads/sites/2/2025/04/Equation_sheet_FINAL_EXAM.pdf',
    },
    {
      label: 'University of Illinois · buckling under compression',
      url: 'https://mechref.engr.illinois.edu/sol/buckling.html',
    },
    {
      label: 'Open University · time-dependent polymer behavior',
      url: 'https://www.open.edu/openlearn/science-maths-technology/chemistry/introduction-polymers/content-section-5.3',
    },
  ],
}
