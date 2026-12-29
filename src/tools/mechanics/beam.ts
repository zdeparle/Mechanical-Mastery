import type { Case, Input, Reading, Tool, Values } from '../types'
import { beam } from '../../rail/model'
import { ix, transitionGap } from '../../rigs/physics'
import { absent, amount, attention, checked, examples, exceeds, field, reading, share } from './common'

type Support = 'simple' | 'fixed'
type Loading = 'point' | 'uniform'
type Form = {
  support: Support
  loading: Loading
  label: string
  equation: string
  reasoning: string[]
  trials: Parameters<typeof examples>[1]
}

function inputs(loading: Loading): Input[] {
  return [
    field('span', 'Span L', 'm', 3, 'Measure from the left support or fixed wall.'),
    ...(loading === 'point'
      ? [
          field('force', 'Point load P', 'kN', 10, 'Positive downward. Use a negative value for uplift.'),
          field(
            'position',
            'Load position a',
            'm',
            1.5,
            'Measure from the left. Either endpoint is allowed.',
          ),
        ]
      : [
          field(
            'intensity',
            'Uniform load w',
            'kN/m',
            5,
            'Force per unit length over the full span. Positive downward.',
          ),
        ]),
    field('width', 'Section width b', 'mm', 50),
    field('depth', 'Vertical depth h', 'mm', 150),
    field('modulus', 'Young’s modulus E', 'GPa', 200),
    field(
      'stress-limit',
      'Bending stress limit',
      'MPa',
      250,
      'Enter a limit for this exercise. The example value is illustrative.',
    ),
    field(
      'ratio-limit',
      'Minimum span / movement',
      '',
      360,
      'For a movement limit of L/360, enter 360. Use your own project criterion.',
    ),
  ]
}

/** Internal moment is positive in sagging. Deflection is positive down.
 * Readings marked as magnitudes carry direction in their notes. The maximum
 * of a zero field occurs everywhere, so no single station represents it. */
function solve(support: Support, loading: Loading, v: Values) {
  const simple = support === 'simple',
    point = loading === 'point'
  const L = amount(v.span, 'Span')
  const E = amount(v.modulus, 'Young’s modulus', 1e9)
  const b = amount(v.width, 'Section width', 0.001)
  const h = amount(v.depth, 'Vertical depth', 0.001)
  const I = checked(ix(b, h), true)
  const EI = checked(E * I, true)
  const maxStress = amount(v['stress-limit'], 'Bending stress limit', 1e6)
  const ratio = amount(v['ratio-limit'], 'Minimum span divided by movement')
  const maxMovement = checked(L / ratio, true)
  const w = point ? 0 : amount(v.intensity, 'Uniform load', 1000, 'signed')
  const P = point ? amount(v.force, 'Point load', 1000, 'signed') : checked(w * L, w !== 0)
  const requested = point ? amount(v.position, 'Load position', 1, 'nonnegative') : checked(L / 2, true)
  // Equal decimal dimensions entered on different scales can reach this
  // boundary a few binary digits apart. Use the common roundoff check on
  // both sides of a station, without a display tolerance or a length floor.
  let a = requested
  if (point && transitionGap(requested, L) === 0) a = L
  else if (point && simple && transitionGap(requested, L / 2) === 0) a = L / 2
  if (a > L)
    throw new RangeError('The load position must lie between zero and the span, including both ends.')

  const bending = P !== 0 && a !== 0 && (!simple || a !== L)
  const near = Math.min(a, L - a)
  let left = P,
    right = 0,
    M = 0,
    peak = 0,
    under = 0,
    slope = 0
  let x = simple ? L / 2 : L

  if (simple && point) {
    // The workshop's point-load beam uses a nonnegative load, mm for
    // the section, m for the span, and mm for its deflection result.
    const q = beam(v.width, v.depth, a, Math.abs(P), L, E)
    const direction = Math.sign(P)
    left = direction * q.left
    right = direction * q.right
    M = direction * q.M
    if (bending) {
      // Set the derivative of the cubic on the longer segment to zero.
      // u is measured from the farther support. x is always from the left.
      const u = Math.sqrt(((L - near) * (L + near)) / 3)
      x = a === L / 2 ? a : a < L / 2 ? L - u : u
      const atZeroSlope = checked(q.deflection(x) / 1000, true)
      // Factored product avoids subtracting near-equal squares at a support.
      under = a === L / 2 ? direction * atZeroSlope : (P * (a * (L - a)) ** 2) / (3 * L * EI)
      // The load is also a boundary of each cubic piece. Near midspan the
      // two candidates can round in opposite directions. Preserve the larger
      // magnitude, but reject a discrepancy beyond arithmetic cancellation.
      if (exceeds(Math.abs(under), atZeroSlope))
        throw new RangeError(
          'The two deflection calculations disagree. Check the force, length and section units.',
        )
      peak = direction * Math.max(atZeroSlope, Math.abs(under))
      slope = (P * a * (L - a) * (L + Math.max(a, L - a))) / (6 * L * EI)
    }
  } else if (simple) {
    left = right = P / 2
    M = (P * L) / 8
    peak = (5 * P * L ** 3) / (384 * EI)
    slope = (P * L ** 2) / (24 * EI)
  } else {
    M = -P * a
    if (point) {
      slope = (P * a ** 2) / (2 * EI)
      under = (P * a ** 3) / (3 * EI)
      // The unloaded tail has constant slope. The load point and the
      // free end coincide only for a tip load or a completely flat span.
      peak = under + slope * (L - a)
    } else {
      peak = (P * L ** 3) / (8 * EI)
      slope = (P * L ** 2) / (6 * EI)
    }
  }

  checked(left, P !== 0 && (!simple || a < L))
  checked(right, simple && P !== 0 && a > 0)
  checked(M, bending)
  checked(slope, bending)
  checked(peak, bending)
  if (point) checked(under, bending)
  const movement = Math.abs(peak)
  const stress = checked((Math.abs(M) * h) / (2 * I), bending)
  const noMoment = 'Every section has zero bending moment. There is no unique peak.'
  const noMovement = 'The entire beam stays on its reference line. There is no unique location.'
  const direction = peak === 0 ? undefined : peak > 0 ? 'Downward.' : 'Upward.'
  const readings: Reading[] = [
    reading('movement', 'Maximum movement', 'mm', movement * 1000, direction),
    bending
      ? reading(
          'movement-position',
          'Location of maximum movement',
          'm',
          checked(x, true),
          'From the left end.',
        )
      : absent('movement-position', 'Location of maximum movement', 'm', noMovement),
    ...(point
      ? [reading('under-load', 'Movement at the load', 'mm', Math.abs(under) * 1000, direction)]
      : []),
    reading(
      'moment',
      'Peak moment magnitude',
      'kN·m',
      checked(Math.abs(M) / 1000, bending),
      M === 0
        ? undefined
        : M > 0
          ? 'Sagging. The top face is in compression.'
          : 'Hogging. The top face is in tension.',
    ),
    bending
      ? reading('moment-position', 'Location of peak moment', 'm', simple ? a : 0, 'From the left end.')
      : absent('moment-position', 'Location of peak moment', 'm', noMoment),
    reading(
      'stress',
      'Peak bending stress magnitude',
      'MPa',
      checked(stress / 1e6, bending),
      'At the outer fibers.',
    ),
    reading('inertia', 'Second moment of area I', 'mm⁴', I * 1e12),
    ...(simple
      ? [
          reading('left', 'Left reaction', 'kN', checked(left / 1000, left !== 0)),
          reading('right', 'Right reaction', 'kN', checked(right / 1000, right !== 0)),
        ]
      : [
          reading('vertical', 'Wall reaction', 'kN', checked(left / 1000, left !== 0)),
          reading(
            'couple',
            'Wall couple',
            'kN·m',
            checked(-M / 1000, bending),
            'Counterclockwise is positive. The internal moment at the wall has the opposite sign.',
          ),
        ]),
    reading('allowed', 'Movement limit', 'mm', maxMovement * 1000),
    bending
      ? reading('ratio', 'Span / maximum movement', '', checked(L / movement, true))
      : absent('ratio', 'Span / maximum movement', '', 'Zero movement leaves no finite ratio.'),
  ]

  const compare = limits(exceeds(stress, maxStress), exceeds(movement, maxMovement))
  function explainPeak() {
    if (P === 0) return 'The applied load is zero. Self-weight is excluded.'
    if (!bending)
      return 'The support takes the load at the same point. There is no lever arm to bend the span.'
    if (simple && !point)
      return 'At midspan, the load on the left half balances the pin reaction. The shear reaches zero there, and symmetry puts both peaks at that section.'
    if (simple && a === L / 2)
      return 'Each end carries half the load. The bending moment peaks under the force, where symmetry also makes the slope zero.'
    const local = share(under, movement)
    if (simple) {
      const side = a < L / 2 ? 'right' : 'left'
      return (
        'The moment peaks at the load. The slope reaches zero farther ' +
        side +
        ', toward midspan.' +
        (local ? ' Movement under the force is about ' + local + ' of the maximum.' : '')
      )
    }
    if (point && a < L)
      return (
        'The unloaded tail stays straight but turns with the loaded segment.' +
        (local ? ' The load point moves about ' + local + ' as far as the tip.' : ' The tip moves farthest.')
      )
    return 'The wall carries the largest bending moment. Rotation accumulates along the span, so the free end moves farthest.'
  }
  const caution = attention(
    simple && P < 0 && 'The reactions require hold-downs. A loose support could lose contact under uplift.',
    P !== 0 && !bending && 'Bearing and local contact stress still need a separate check.',
    bending &&
      (simple || !point ? L : a) <= 10 * h &&
      'The loaded span is at most ten section depths. Shear deformation can matter here.',
    Math.abs(slope) >= 0.1 &&
      'The predicted slope reaches at least 1 in 10. Check the small-rotation assumption before using the linear result.',
  )
  const aligned =
    requested === a
      ? ''
      : 'Within numerical roundoff, the load position coincides with ' +
        (a === L ? 'the right end. ' : 'midspan. ')
  return { readings, interpretation: aligned + explainPeak() + ' ' + compare, caution }
}

function limits(overStress: boolean, overMovement: boolean) {
  if (overStress && overMovement)
    return 'Both entered limits are exceeded. At fixed width, doubling the depth cuts stress to one quarter and movement to one eighth.'
  if (overStress)
    return 'Bending stress exceeds the entered limit. Movement stays within its limit. More depth would lower the stress. Changing E alone would leave it unchanged.'
  if (overMovement)
    return 'Movement exceeds the entered limit. Bending stress stays within its limit. A higher E would reduce the movement.'
  return 'The model meets both entered limits.'
}

function make(spec: Form): Case {
  const { support, loading, label, equation, reasoning, trials } = spec
  const controls = inputs(loading)
  const mounting =
    support === 'simple'
      ? 'A pin and roller prevent vertical movement at the two ends.'
      : 'The wall on the left fixes both position and slope. The right end is free.'
  return {
    id: support + '-' + loading,
    label,
    inputs: controls,
    setup:
      mounting +
      ' Use a slender, solid rectangular beam with constant E and small elastic deflections. Measure x from the left. Positive loads and deflections point down. Positive reactions point up. Peak readings give magnitudes.',
    equation,
    reasoning,
    limits:
      'Self-weight, shear deformation and local bearing are excluded. A short beam, yielding material, flexible support or large rotation can change the result. The two limits belong to the exercise.',
    solve: (v) => solve(support, loading, v),
    examples: examples(controls, trials),
  }
}

const simplePoint = make({
  support: 'simple',
  loading: 'point',
  label: 'Simple supports · point load',
  equation: String.raw`\begin{aligned}
  s&=\min(a,L-a)\\
  u&=\sqrt{(L^2-s^2)/3}\\
  M_a&=Pa(L-a)/L\\
  \delta_*&=Psu^3/(3EIL)
  \end{aligned}`,
  reasoning: [
    'Balance moments about the left pin. The right reaction is Pa/L. The rest acts at the left pin. At the load, multiply the left reaction by a to find the bending moment.',
    'Use the vertical depth in I = bh³/12. At the top or bottom edge, the stress magnitude is |M|h/(2I).',
    'For an off-center force, s is the shorter distance to a support. Measure u from the other support to the point of zero slope. A load at 0.75 m on a 3 m span gives u ≈ 1.677 m from the right. The peak movement δ* occurs at x ≈ 1.323 m from the left.',
  ],
  trials: [
    [
      'Quarter span',
      { position: 0.75 },
      'Does the point of greatest movement follow the load all the way to 0.75 m?',
    ],
    [
      'Mirror the load',
      { position: 2.25 },
      'Which readings swap sides when the force moves to the other quarter point?',
    ],
    [
      'Camera rail',
      { span: 1, force: 0.1, position: 0.5, width: 40, depth: 10, 'ratio-limit': 2000 },
      'The shot permits 0.5 mm of sag. Swap width and depth. Does the same rail meet the limit on edge?',
    ],
    [
      'Load over the roller',
      { position: 3 },
      'How can the roller carry the full load while every section has zero bending moment?',
    ],
  ],
})
const simpleUniform = make({
  support: 'simple',
  loading: 'uniform',
  label: 'Simple supports · uniform load',
  equation: String.raw`\begin{aligned}
  R_A=R_B&=wL/2\\
  M_{L/2}&=wL^2/8\\
  \delta_{L/2}&=5wL^4/(384EI)
  \end{aligned}`,
  reasoning: [
    'For the reactions, replace the distributed load by wL at midspan. A load of 5 kN/m over 3 m gives a total of 15 kN, so each support carries 7.5 kN.',
    'Cut at midspan. The left reaction turns one way and the load on the left half turns the other. The net moment there is 5.625 kN·m for that example.',
    'For deflection, keep the load distributed. Integrate the curved moment diagram twice, using zero displacement at the pin and zero slope at the center. Use I = bh³/12 and |M|h/(2I) for the edge stress.',
  ],
  trials: [
    ['Shelf across one bay', {}, 'What load would a scale beneath each end report?'],
    [
      'Remove the middle post',
      { span: 6 },
      'With the same load per meter, how do the moment and movement change when the span doubles?',
    ],
    [
      'A restrained cover',
      { intensity: -5 },
      'Which support forces must reverse when suction lifts the cover?',
    ],
  ],
})
const fixedPoint = make({
  support: 'fixed',
  loading: 'point',
  label: 'Cantilever · point load',
  equation: String.raw`\begin{aligned}
  M_0&=-Pa\\
  \delta_a&=Pa^3/(3EI)\\
  \delta_L&=Pa^2(3L-a)/(6EI)
  \end{aligned}`,
  reasoning: [
    'The wall balances the whole force and its moment Pa. The internal bending moment just inside the wall has the opposite sign. Find the extreme stress there with I = bh³/12 and |M|h/(2I).',
    'The loaded part bends like a cantilever of length a. At the load, its slope is Pa²/(2EI). Past the load there is no bending moment to change that slope.',
    'Add the drop over the straight tail to the drop at the force. For a halfway load the tip moves 2.5 times as far as the load point.',
  ],
  trials: [
    ['Motor halfway out', {}, 'If a sensor sits at the tip, will it read the same movement as the motor?'],
    [
      'Move the motor to the tip',
      { position: 3 },
      'What happens to the wall moment when the same motor moves twice as far from the wall?',
    ],
    [
      'Keep the motor, shorten the arm',
      { span: 1.5 },
      'Does cutting away the unloaded tail reduce the bending stress at the wall?',
    ],
  ],
})
const fixedUniform = make({
  support: 'fixed',
  loading: 'uniform',
  label: 'Cantilever · uniform load',
  equation: String.raw`\begin{aligned}
  R&=wL\\
  M_0&=-wL^2/2\\
  \delta_L&=wL^4/(8EI)
  \end{aligned}`,
  reasoning: [
    'Put the resultant wL at the center to balance the wall forces. A 3 m arm with 5 kN/m carries 15 kN at a 1.5 m lever arm. The wall supplies a counterclockwise couple of 22.5 kN·m.',
    'At any cut, the load beyond it spans L − x. The internal moment is −w(L − x)²/2. Its largest magnitude occurs at the wall, where the edge stress magnitude is |M|h/(2I).',
    'Integrate the moment distribution with both displacement and slope zero at the wall. With I = bh³/12, doubling the depth cuts the tip movement to one eighth.',
  ],
  trials: [
    [
      'Cable tray',
      {},
      'Does a single 15 kN load at the center reproduce both the wall couple and the tip movement?',
    ],
    [
      'Twice the depth',
      { depth: 300 },
      'How much does doubling only the vertical depth reduce the bending stress?',
    ],
    ['Half the projection', { span: 1.5 }, 'Which falls faster as the overhang shrinks, movement or moment?'],
  ],
})

export const bending: Tool = {
  id: 'beam',
  title: 'Beam bending',
  lesson: '06-03',
  prompt: 'Where does the beam move farthest, and is that where the stress peaks?',
  search:
    'beam calculator simple simply supported pin roller SS cantilever fixed point load distributed uniform UDL reactions bending moment section inertia stress deflection sag elastic curve',
  cases: [simplePoint, simpleUniform, fixedPoint, fixedUniform],
  sources: [
    {
      label: 'University of Illinois · beam deflection and boundary conditions',
      url: 'https://mechref.engr.illinois.edu/sol/deflection.html',
    },
    {
      label: 'University of Illinois · bending stress',
      url: 'https://mechref.engr.illinois.edu/sol/bending.html',
    },
    {
      label: 'Purdue ME 323 · Craig beam tables (PDF)',
      url: 'https://www.purdue.edu/freeform/me323/wp-content/uploads/sites/2/2024/02/ME-323-Craig-Superposition-Tables.pdf',
    },
    {
      label: 'Missouri S&T · when shear deformation matters',
      url: 'https://web.mst.edu/~jthomas/classes/2211/lessons/deflection/instructions/index.html',
    },
  ],
}
