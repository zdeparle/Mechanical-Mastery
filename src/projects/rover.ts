import { beam } from '../rail/model'
import { eq, fmt, metric, round, select, source } from '../rigs/factory'
import { range, transitionGap } from '../rigs/physics'
import {
  bound,
  check,
  sample,
  table,
  validValues,
  type Case,
  type Decision,
  type Report,
  type Values,
} from './types'

export const sections = [
  [20, 140],
  [35, 110],
  [40, 120],
  [30, 120],
] as const
const names = sections.map(([b, h]) => `${b} × ${h} mm`)
const controls = [select('section', 'Width × vertical height', ...names)]
const L = 3,
  E = 200e9,
  rho = 7800,
  g = 10,
  efficiency = 0.8,
  trolley = 50,
  prop = 150
/** One second from rest with constant jerk 2 m/s³. The repeat take is at constant speed. */
export function lift(section: number, revised = false, t = 1) {
  range(t)
  const a = revised ? 0 : 2 * t,
    v = revised ? 1 : t * t,
    travel = revised ? t : t ** 3 / 3
  const z = loadCase(section, prop, a)
  return { ...z, v, travel, power: (z.tension * v) / efficiency }
}
function loadCase(section: number, payload: number, a: number) {
  if (!Number.isInteger(section) || !Object.hasOwn(sections, section))
    throw new RangeError('Choose a listed rail.')
  const [b, h] = sections[section]
  const mass = rho * L * (b / 1000) * (h / 1000),
    w = (mass * g) / L
  const tension = payload * (g + a),
    P = tension + trolley * g
  const center = beam(b, h, L / 2, P, L, E),
    I = center.I * 1e-12
  const reaction = center.left + (w * L) / 2,
    moment = center.M + (w * L * L) / 8
  const stress = (moment * (h / 2000)) / I / 1e6
  const ownSag = ((5 * w * L ** 4) / (384 * E * I)) * 1000,
    sag = center.sag + ownSag
  const stressOk = transitionGap(stress, 30) <= 0,
    sagOk = transitionGap(sag, 2) <= 0
  return {
    a,
    payload,
    mass,
    total: mass + trolley + payload,
    w,
    tension,
    P,
    reaction,
    moment,
    I,
    stress,
    sag,
    ownSag,
    stressOk,
    sagOk,
    feasible: stressOk && sagOk,
  }
}
/** At the design instant both stress and sag rise monotonically with line pull. */
export function liftBounds(section: number, revised = false) {
  return ([-1, 0, 1] as const).map((side) => ({
    side,
    ...loadCase(section, prop + 2 * side, (revised ? 0 : 2) + 0.1 * side),
  }))
}

/** More line pull adds the same point load at the trolley. The rail's own
 * weight stays fixed. Each reserve is the signed line-force increment in N
 * that takes the indicated channel exactly to its fictional cutoff.
 */
export function liftReserve(section: number, revised = false) {
  const z = lift(section, revised)
  const stressPerN = ((L / 4) * (sections[section][1] / 2000)) / z.I / 1e6
  const sagPerN = (1000 * L ** 3) / (48 * E * z.I)
  const stress = (30 - z.stress) / stressPerN
  const sag = (2 - z.sag) / sagPerN
  const high = liftBounds(section, revised)[2]
  const extra = high.tension - z.tension
  const reserve = Math.min(stress, sag)
  return { stress, sag, governs: stress <= sag ? 'stress' : 'sag', reserve, extra, margin: reserve - extra }
}

const status = (r: ReturnType<typeof loadCase>) =>
  !r.stressOk
    ? 'Stress over 30 MPa'
    : !r.sagOk
      ? 'Sag over 2.00 mm'
      : transitionGap(r.stress, 30) === 0
        ? 'Stress at 30 MPa, exactly allowed'
        : transitionGap(r.sag, 2) === 0
          ? 'Sag at 2.00 mm, exactly allowed'
          : 'Within both limits'
export function ranking(revised = false) {
  return sections
    .map((_, section) => ({ section, ...lift(section, revised) }))
    .sort((a, b) => a.mass - b.mass)
}
function tradeoff(end: ReturnType<typeof lift>, winner: ReturnType<typeof lift>) {
  const stress = winner.stress - end.stress
  const sag = winner.sag - end.sag
  return `Compared with the lightest passing cut, this rail weighs ${round(end.mass - winner.mass, 2)} kg more. It leaves ${round(Math.abs(stress), 3)} MPa ${stress > 0 ? 'more' : 'less'} stress margin and ${round(Math.abs(sag), 3)} mm ${sag > 0 ? 'more' : 'less'} sag allowance.`
}
function decision(
  end: ReturnType<typeof lift>,
  winner: ReturnType<typeof ranking>[number],
  revised: boolean,
  crossing: number,
): Decision {
  if (!end.sagOk)
    return {
      at: Math.min(1, crossing + 0.01),
      title: 'The trolley drops out of alignment',
      evidence: `At ${round(crossing, 4)} s the shot still meets the 2.00 mm limit. By the end it misses by ${round(end.sag - 2, 3)} mm. Peak stress still has ${round(30 - end.stress, 3)} MPa to spare.`,
      investigate: `The rail’s own weight contributes ${round(end.ownSag, 3)} mm of sag. Compare the vertical depths of two cuts. Which one increases the second moment with less steel?`,
      lesson: '06-03',
    }
  if (!end.stressOk)
    return {
      at: Math.min(1, crossing + 0.01),
      title: 'The stress limit governs',
      evidence: `Stress reaches 30 MPa at ${round(crossing, 4)} s and finishes ${round(end.stress - 30, 3)} MPa above the cutoff. The shot still has ${round(2 - end.sag, 3)} mm of sag allowance.`,
      investigate:
        'Compare the section modulus 2I/h with a wider cut. Extra depth raises I but also moves the extreme fiber farther from the neutral axis.',
      lesson: '06-03',
    }
  if (end.mass > winner.mass) {
    return {
      at: 1,
      title: 'Both limits pass with extra mass',
      evidence: tradeoff(end, winner),
      investigate: revised
        ? 'Keep this cut as a baseline and try a lighter, deeper section. What happens to each margin at constant lift speed?'
        : 'Keep this cut as a baseline. Hold the vertical depth at 120 mm and reduce the width. What fraction of each limit does the narrower rail use?',
      lesson: '06-03',
    }
  }
  return {
    at: 1,
    title: 'This is the lightest cut that clears the shot',
    evidence: `At a trolley load of ${fmt(end.P)} N, stress has ${round(30 - end.stress, 3)} MPa of margin and the shot has ${round(2 - end.sag, 3)} mm of sag allowance left.`,
    investigate: revised
      ? 'Compare this cut at both accelerations. Which term disappears from the line tension when the prop enters at constant speed?'
      : 'Inspect the high-load row of the sensitivity test. Which of the two limits would the crew reach first if line pull continued to rise?',
    lesson: '03-01',
  }
}
function experiment(input: Values, revised: boolean): Report {
  const { section } = validValues(controls, input),
    end = lift(section, revised),
    initial = lift(section, revised, 0)
  const winner = ranking(revised).find((z) => z.feasible)!
  const crossing = (limit: number, lo: number, hi: number) => (limit - lo) / (hi - lo)
  const events: [number, string][] = [
    [0, 'Start of take'],
    [1, 'Check design instant'],
  ]
  let atLimit = 1
  if (initial.feasible && !end.feasible) {
    const [event, name] = end.stressOk
      ? ([crossing(2, initial.sag, end.sag), 'Sag reaches 2.00 mm'] as const)
      : ([crossing(30, initial.stress, end.stress), 'Stress reaches 30 MPa'] as const)
    events.splice(1, 0, [event, name], [Math.min(1, event + 0.01), 'Just past limit'])
    atLimit = event
  }
  return {
    decision: decision(end, winner, revised, atLimit),
    limits: [
      check('Bending stress', end.stressOk, `${round(end.stress, 3)} MPa against 30 MPa`),
      check('Midspan sag', end.sagOk, `${round(end.sag, 3)} mm against 2.00 mm`),
    ],
    objective: check(
      'Lightest feasible rail',
      end.feasible && end.mass <= winner.mass,
      !end.feasible
        ? 'A limit rules out this section.'
        : end.mass > winner.mass
          ? 'A lighter section passes both checks.'
          : 'No lighter candidate passes both checks.',
    ),
    summary: `${names[section]} · ${round(end.mass, 2)} kg · ${status(end)}`,
    result: [
      metric('mass', 'Rail mass', 'kg', end.mass),
      metric('total', 'Rail, trolley and prop', 'kg', end.total),
      metric('stress', 'Peak stress', 'MPa', end.stress, 3),
      metric('sag', 'Peak sag', 'mm', end.sag, 3),
      metric('own', 'Sag from rail alone', 'mm', end.ownSag, 3),
      metric('w', 'Rail weight per metre', 'N/m', end.w),
      metric('I', 'Second moment', 'mm⁴', end.I * 1e12, 0),
    ],
    events,
    live: (f) => {
      const z = lift(section, revised, f)
      return [
        metric('t', 'Time', 's', f, 3),
        metric('v', 'Lift speed', 'm/s', z.v, 3),
        metric('a', 'Acceleration', 'm/s²', z.a, 3),
        metric('T', 'Line tension', 'N', z.tension, 1),
        metric('P', 'Trolley load on rail', 'N', z.P, 1),
        metric('R', 'Each reaction', 'N', z.reaction, 1),
        metric('M', 'Midspan moment', 'N·m', z.moment, 1),
        metric('stress', 'Bending stress', 'MPa', z.stress, 3),
        metric('sag', 'Midspan sag', 'mm', z.sag, 3),
      ]
    },
    caption: (f) => {
      const z = lift(section, revised, f)
      return (
        `The prop has risen ${round(z.travel * 1000, 1)} mm. ${status(z)}. ` +
        (!z.sagOk
          ? 'The shot would miss its alignment target. The bending calculation alone cannot predict fracture.'
          : !z.stressOk
            ? 'This is the production team’s stress cutoff. Material failure requires a different check.'
            : revised
              ? 'Constant lift speed holds line force steady.'
              : 'Watch how the reactions share each additional newton of line pull.')
      )
    },
    tables: [
      table(
        'Load trace',
        [
          'Time (s)',
          'Speed (m/s)',
          'Acceleration (m/s²)',
          'Line (N)',
          'Point load (N)',
          'Each support (N)',
          'Moment (N·m)',
          'Stress (MPa)',
          'Sag (mm)',
          'At this instant',
        ],
        sample(20, (t) => {
          const z = lift(section, revised, t)
          return [
            round(t),
            round(z.v, 4),
            fmt(z.a),
            z.tension,
            z.P,
            round(z.reaction, 2),
            round(z.moment, 2),
            round(z.stress, 3),
            round(z.sag, 3),
            status(z),
          ]
        }),
        'All values are simulated. Tension acts upward on the prop and downward at the trolley. Both reactions act upward.',
      ),
      table(
        'Cut list',
        ['Section', 'Width (mm)', 'Vertical height (mm)', 'Rail mass (kg)'],
        sections.map(([b, h], i) => [String.fromCharCode(65 + i), b, h, round(lift(i).mass)]),
        'Assume solid rectangular stock and a 3 m cut. The trolley and prop add 200 kg to every choice.',
      ),
      table(
        'If the load or acceleration varies',
        [
          'Line pull',
          'Prop (kg)',
          'Acceleration (m/s²)',
          'Tension (N)',
          'Stress (MPa)',
          'Sag (mm)',
          'Result',
        ],
        liftBounds(section, revised).map((z) => [
          ['Lowest', 'Nominal', 'Highest'][z.side + 1],
          z.payload,
          round(z.a, 2),
          round(z.tension, 1),
          bound(z.stress, 3, z.side),
          bound(z.sag, 3, z.side),
          status(z),
        ]),
        'Ungraded sensitivity test. Suppose the prop mass can vary by ±2 kg and acceleration by ±0.10 m/s² at the design instant. Raising either one increases line pull, so the outer rows bound every combination. The middle row uses the brief. Bounds round outward.',
      ),
    ],
    test: {
      question: revised
        ? 'Which change belongs in the load model once the prop rises at constant speed?'
        : 'Which downward loads act on the rail during the accelerating take?',
      options: revised
        ? [
            'Drop the prop load once speed is steady.',
            'Keep the prop and trolley weights and drop the acceleration term.',
            'Use the old peak tension because the lift speed still reaches 1 m/s.',
          ]
        : [
            'A single point force equal to the prop’s weight.',
            'A point load from the motor’s input power divided by speed.',
            'A point load from line tension and trolley weight, plus the rail’s distributed weight.',
          ],
      answer: revised ? 1 : 2,
      explain: revised
        ? 'At constant speed the net force on the prop is zero. Upward line tension balances its weight.'
        : 'Only the prop accelerates. The trolley transmits tension plus its own weight to the rail. Add the distributed load separately.',
      numerical: 'At the end of the take, what input power must the drive supply?',
      target: end.power / 1000,
      unit: 'kW',
      tolerance: 0.005,
      calculation: `Lift power uses the moving line. Divide ${fmt(end.tension)} N × 1 m/s by 0.80 to get ${fmt(end.power)} W. The stationary trolley adds load to the rail without drawing lift power.`,
      defend: revised
        ? 'Which earlier rejection, if any, can you reverse? Defend your new cut with the changed load and the remaining margin.'
        : 'Name the cut you would send to the shop. Compare it with the next lighter one, or with a heavier one if yours is lightest. Which limit matters?',
      criterion:
        'I named an alternative, quoted at least one numerical margin and explained why the changed load or geometry matters.',
    },
  }
}

export function rover(revised = false): Case {
  const winner = ranking(revised).find((z) => z.feasible)!
  const upper = liftBounds(winner.section, revised)[2]
  return {
    id: 'rover',
    number: 'A',
    title: 'Save the rover',
    revised,
    intro:
      'A miniature rover has one take to clear a crater. Choose the lightest rail that keeps the lift in frame.',
    job: revised
      ? 'The director has changed the shot. The prop enters already moving at a steady 1 m/s. Which rail would you order now?'
      : 'The lunar rover hangs above a film set. Use 10 m/s² for gravity in the studio. Which rail can support the lift with the least steel?',
    given: [
      'A stationary 50 kg trolley sits halfway along a 3 m simply supported rail. One ideal vertical line lifts the 150 kg prop. Drive efficiency is 80%. Use g = 10 m/s².',
      revised
        ? 'The entire one-second take has zero acceleration. The prop rises at 1 m/s.'
        : 'Starting from rest, upward acceleration rises linearly from 0 to 2 m/s² in 1 second. The prop reaches 1 m/s at that instant.',
      'The rail has elastic modulus 200 GPa and density 7,800 kg/m³. Include its own weight. Only the four solid sections on the cut list are available.',
    ],
    requirements: [
      'Keep absolute bending stress at or below 30 MPa and downward sag at or below 2.00 mm throughout the take.',
      'Among passing cuts, request the lightest rail. The second dimension stays vertical.',
    ],
    controls,
    start: { section: 1 },
    playSeconds: 8,
    trace: (seconds) =>
      `The full replay shows 1 s of lift in ${seconds} s. Each design check uses the most demanding instant of the lift.`,
    formulas: [
      eq`T=m_p(g+a),\quad P=T+m_tg,\quad \mathcal{P}_{in}=\frac{Tv}{\eta}`,
      eq`w=\rho bhg,\quad I=\frac{bh^3}{12},\quad R_A=R_B=\frac{P+wL}{2}`,
      eq`M_{\max}=\frac{PL}{4}+\frac{wL^2}{8},\quad |\sigma|_{\max}=\frac{M_{\max}h}{2I}`,
      eq`\delta_{\max}=\frac{PL^3}{48EI}+\frac{5wL^4}{384EI}`,
    ],
    theory: [
      'The prop mass mₚ sets line tension T. The trolley mass mₜ stays at the same height. Pulling up is positive for prop motion. Take P and w as positive downward loads and each R as an upward reaction. For input power in watts, use line speed v in m/s, tension in newtons and efficiency η as a fraction.',
      'Convert width b and vertical height h to metres. Multiply density ρ by the section area and length L for rail mass. Use E in Pa, I in m⁴ and distances in metres before converting stress to MPa and sag to mm.',
      'By symmetry the moment and sag peak at midspan. Small elastic deflections let us add the point-load and distributed-load solutions. The final frame has the largest line pull during acceleration. At constant speed the load stays the same throughout the take.',
    ],
    exceptions: [
      'These fictional acceptance limits cannot rate lifting equipment. A real design needs the actual load history, rope dynamics, proof and safety requirements, connection checks and a qualified review.',
      'Local wheel contact, lateral instability, vibration, impact, joint flexibility, shear deflection and fatigue lie outside this quasi-static bending model.',
    ],
    sources: [
      source(
        'University of Illinois, beam deflection tables',
        'https://courses.grainger.illinois.edu/tam251/fa2017/BeamDeflectionTables.pdf',
      ),
      source(
        'OpenStax University Physics I, power',
        'https://openstax.org/books/university-physics-volume-1/pages/7-4-power',
      ),
    ],
    lessons: [
      ['03-01', 'Force balance'],
      ['04-02', 'Support reactions'],
      ['06-03', 'Bending stiffness'],
    ],
    examples: sections.map((_, section) => {
      const r = lift(section, revised)
      return {
        name: names[section],
        values: { section },
        why:
          `${round(r.mass)} kg gives ${round(r.stress, 3)} MPa and ${round(r.sag, 3)} mm. ${status(r)}. ` +
          (section === winner.section
            ? 'This is the lightest passing cut.'
            : r.feasible
              ? tradeoff(r, winner)
              : ''),
      }
    }),
    explanation: [
      `For the ${names[winner.section]} cut, the line pulls with ${fmt(winner.tension)} N. The stationary trolley adds 500 N. The rail adds ${fmt(winner.w)} N/m, spread over 3 m.`,
      `Each support supplies ${fmt(winner.reaction)} N. Taking moments on either half gives ${fmt(winner.moment)} N·m at the center. The rail contributes ${round(winner.ownSag, 3)} mm to the total sag of ${round(winner.sag, 3)} mm.`,
      revised
        ? 'With no acceleration the 20 × 140 mm rail clears the stress limit. Its extra depth is valuable even with its narrow width.'
        : 'The tallest, narrowest cut misses stress by a fraction of a megapascal. The 35 × 110 mm rail meets stress and still sags too far. Mass alone ranks neither bending margin nor stiffness.',
      `At the upper end of the separate load test, the 152 kg prop produces ${round(upper.tension, 1)} N line pull. Stress reaches ${bound(upper.stress, 3, 1)} MPa and sag reaches ${bound(upper.sag, 3, 1)} mm. Both still clear the fictional limits. The extra check leaves the same idealizations in place.`,
    ],
    run: (v) => experiment(v, revised),
  }
}
