import { cooling as oneNode, pumpIntersection, range, transitionGap } from '../rigs/physics'
import { control, eq, fmt, metric, round, select, source } from '../rigs/factory'
import {
  bound,
  check,
  sample,
  table,
  validValues,
  type Case,
  type Decision,
  type Values,
  type Report,
} from './types'

const speeds = Array.from({ length: 21 }, (_, i) => 5 * i)
const controls = [
  select('repair', 'Service action', 'Leave as found', 'Reseat the interface', 'Clear the inlet'),
  select('speed', 'Fan speed', ...speeds.map((n) => n + '%')),
  control('testW', 'Separate heat test', 'W', 0, 36, 1),
  control('testAmbient', 'Separate room test', '°C', 15, 45, 1),
]
const fixed = (revised: boolean) => (revised ? { heat: 22, ambient: 40 } : { heat: 24, ambient: 35 })
const start = (revised: boolean) => ({
  repair: 0,
  speed: 12,
  testW: fixed(revised).heat,
  testAmbient: fixed(revised).ambient,
})
const limit = 55,
  fall = 250000,
  normal = 350000,
  blocked = 1500000,
  efficiency = 0.35
const Cm = 160,
  Cs = 320,
  area = 0.1,
  span = 1800
/** Q in m³/s. Pressure in Pa. The fan curve is restricted to the positive-pressure branch. */
export function airflow(speedPercent: number, isBlocked: boolean) {
  const ratio = range(speedPercent, 0, 100) / 100
  const peak = 60 * ratio ** 2,
    rise = isBlocked ? blocked : normal
  const { flow, head, residual } = pumpIntersection(peak, fall, 0, rise)
  const fanWatts = (flow * head) / efficiency,
    maxFlow = Math.sqrt(peak / fall)
  const h = 4.5 + 17.5 * Math.sqrt(flow / 0.01)
  const curves = (flow: number) => {
    range(flow, 0, maxFlow)
    return { fan: Math.max(0, peak - fall * flow * flow), system: rise * flow * flow }
  }
  return { flow, head, residual, fanWatts, maxFlow, h, UA: h * area, curves }
}
/** Exact two-node step response, both nodes starting at ambient.
 * The slower eigenvalue is evaluated with the product of the two roots.
 */
export function transient(ambient: number, heat: number, R: number, UA: number) {
  range(ambient, 15, 45)
  range(heat, 0, 36)
  range(R, 0.1, 1)
  range(UA, 0.4, 2.25)
  const G = 1 / R,
    sum = G / Cm + (G + UA) / Cs,
    product = (G * UA) / (Cm * Cs)
  const discriminant = sum ** 2 - 4 * product
  if (discriminant <= 0) throw new RangeError('This two-node model needs two real decay rates.')
  const fast = (sum + Math.sqrt(discriminant)) / 2,
    slow = product / fast
  const sinkRise = heat / UA,
    moduleRise = sinkRise + heat * R
  const rise = (time: number, target: number, slope: number) => {
    const B = (slope - slow * target) / (fast - slow)
    return -(target - B) * Math.expm1(-slow * time) - B * Math.expm1(-fast * time)
  }
  const at = (seconds: number) => {
    range(seconds, 0, 86400)
    const module = rise(seconds, moduleRise, heat / Cm),
      sink = rise(seconds, sinkRise, 0)
    const conducted = (module - sink) * G,
      rejected = UA * sink
    if (
      ![module, sink, rejected, conducted].every(Number.isFinite) ||
      module > moduleRise + 1e-9 ||
      sink > module + 1e-9
    )
      throw new RangeError('Temperatures are inconsistent with this heating step.')
    return { module: ambient + module, sink: ambient + sink, conducted, rejected, stored: heat - rejected }
  }
  return { at, slow, fast, module: ambient + moduleRise, sink: ambient + sinkRise }
}

function model(revised: boolean, repair: number, level: number, ambient: number, heat: number) {
  if (!Number.isInteger(repair) || !Number.isInteger(level))
    throw new RangeError('Use an available service action and speed setting.')
  const R = !revised && range(repair, 0, 2) !== 1 ? 0.7 : 0.2
  const air = airflow(speeds[range(level, 0, 20)], revised && range(repair, 0, 2) !== 2)
  const thermal = transient(ambient, heat, R, air.UA)
  return { ...air, ...thermal, ambient, heat, R, repair, level, feasible: thermal.module <= limit }
}
export function cameraTest(input: Values, revised = false, free = false) {
  const v = validValues(controls, input),
    { ambient, heat } = fixed(revised)
  return model(revised, v.repair, v.speed, free ? v.testAmbient : ambient, free ? v.testW : heat)
}
/** At fixed airflow, steady temperature increases with all three independent inputs. */
export function cameraBounds(input: Values, revised = false) {
  const q = cameraTest(input, revised)
  return ([-1, 0, 1] as const).map((side) => {
    const dR = 0.02 * side,
      ambient = q.ambient + 0.5 * side,
      heat = q.heat + 0.5 * side
    const z = transient(ambient, heat, q.R + dR, q.UA)
    return { side, dR, ambient, heat, module: z.module, margin: limit - z.module }
  })
}

/** Invert the steady equation at the warm corner. The rating here is the
 * largest nominal heat input compatible with all independent increments.
 */
export function studioAllowance(input: Values, revised = false) {
  const q = cameraTest(input, revised)
  const maximum = (limit - (q.ambient + 0.5)) / (q.R + 0.02 + 1 / q.UA) - 0.5
  const warm = cameraBounds(input, revised)[2]
  return { maximum, nominal: q.heat, margin: maximum - q.heat, warm: warm.module }
}
export function fanTrials(revised = false) {
  const { ambient, heat } = fixed(revised)
  return [0, 1, 2].flatMap((repair) => speeds.map((_, level) => model(revised, repair, level, ambient, heat)))
}
export function quietest(revised = false) {
  const best = fanTrials(revised)
    .filter((q) => q.feasible)
    .sort((a, b) => a.fanWatts - b.fanWatts)
    .at(0)
  if (!best) throw new RangeError('No available design meets the steady limit.')
  return best
}
export function reducedCooling(seconds: number) {
  return oneNode(80, 20, range(seconds, 0, 600), 60)
}

function decision(
  q: ReturnType<typeof cameraTest>,
  found: ReturnType<typeof cameraTest>,
  best: ReturnType<typeof quietest>,
  revised: boolean,
  crossing: number,
): Decision {
  if (!q.feasible) {
    const at = Math.min(1, crossing + 1 / 60)
    const when = `At ${speeds[q.level]}% fan speed the module reaches 55 °C after ${round((crossing * span) / 60, 2)} min.`
    if (q.repair !== best.repair)
      return revised
        ? {
            at,
            title: 'The heat reaches the sink but the air path resists it',
            evidence: `${when} In the separate full-speed test at thermal equilibrium, the as-found unit moves ${round(found.flow * 1000, 3)} L/s and the healthy unit moves 10 L/s. Both show a ${round(found.module - found.sink, 1)} K drop across the interface.`,
            investigate: q.level
              ? 'Compare pressure loss at the same flow. Which service action would move the crossing toward higher flow at the same fan speed?'
              : 'With the fan stopped, both inlets give zero flow. Set the fan to full speed. Which repair restores the healthy flow at that speed?',
            lesson: '10-04',
          }
        : {
            at,
            title: 'The large temperature drop occurs before the sink',
            evidence: `${when} In the separate full-speed test at thermal equilibrium, both units move 10 L/s. The interface drop is ${round(found.module - found.sink, 1)} K on the as-found unit and 4.8 K on the healthy one.`,
            investigate:
              'Compare interface drops at equal heat input. Which repair can reduce this part of the thermal resistance?',
            lesson: '11-01',
          }
    const instant = q.at(crossing * span)
    return {
      at,
      title: q.level ? 'The repaired unit still needs more airflow' : 'Natural convection falls short',
      evidence: `${when} At that instant the sink is ${round(instant.sink - q.ambient, 2)} K above the room and the module is ${round(instant.module - instant.sink, 2)} K above the sink. The contact carries ${round(instant.conducted, 2)} W. At steady state it carries all ${q.heat} W. The sink rise is then ${round(q.sink - q.ambient, 2)} K and the contact drop is ${round(q.module - q.sink, 2)} K.`,
      investigate:
        'Hold the repair fixed and increase fan speed by one step. At steady state, which temperature difference falls and which stays fixed?',
      lesson: '11-02',
    }
  }
  const extra = q.fanWatts - best.fanWatts
  return {
    at: 1,
    title: extra > 0 ? 'A cooler module costs more fan power' : 'This speed meets the limit at minimum power',
    evidence:
      extra > 0
        ? `Your design spends ${round(extra, 5)} W more than the minimum and gains ${round(best.module - q.module, 3)} K of steady margin.`
        : `The steady module has ${round(limit - q.module, 3)} K of margin. At the next lower setting, heat leaves the sink too slowly for continuous operation.`,
    investigate:
      extra > 0
        ? 'Keep this run as a baseline. How many watts could you save by moving down one speed setting, and would the extra temperature rise fit?'
        : 'Inspect the warmest sensitivity case. Is there a fan speed that would cover the entire wider range?',
    lesson: '11-02',
  }
}

function experiment(input: Values, revised: boolean): Report {
  const v = validValues(controls, input)
  const q = cameraTest(v, revised),
    free = cameraTest(v, revised, true),
    best = quietest(revised)
  const found = cameraTest({ ...v, repair: 0, speed: 20 }, revised),
    repaired = cameraTest({ ...v, repair: revised ? 2 : 1, speed: 20 }, revised)
  const events: [number, string][] = [
    [0, 'Power on'],
    [1, 'After 30 minutes'],
  ]
  let atLimit = 1
  if (!q.feasible && q.at(span).module > limit) {
    let lo = 0,
      hi = 1
    for (let i = 0; i < 50; i++) {
      const mid = (lo + hi) / 2
      if (q.at(mid * span).module > limit) hi = mid
      else lo = mid
    }
    atLimit = (hi + lo) / 2
    events.splice(
      1,
      0,
      [atLimit, 'Temperature reaches 55 °C'],
      [Math.min(1, atLimit + 1 / 60), 'Thirty seconds later'],
    )
  }
  const curveRows = sample(20, (f) => {
    const flow = q.maxFlow * f,
      z = q.curves(flow)
    return [round(flow * 1000, 4), round(z.fan, 4), round(z.system, 4), round(z.fan - z.system, 4)]
  })
  if (q.flow > 0) {
    curveRows.push([round(q.flow * 1000, 4), round(q.head, 4), round(q.head, 4), '0 · operating point'])
    curveRows.sort((a, b) => Number(a[0]) - Number(b[0]))
  }
  const curve = table(
    'Fan and inlet at this speed',
    ['Flow (L/s)', 'Fan pressure (Pa)', 'System loss (Pa)', 'Surplus (Pa)'],
    q.flow > 0 ? curveRows : [curveRows[0]],
    q.flow > 0
      ? 'With a pressure surplus the flow can rise. At the operating point the fan supplies exactly the system loss. Only the nonnegative fan branch is shown.'
      : 'At zero speed both curves meet at zero flow and pressure. Natural convection still carries heat.',
  )
  return {
    decision: decision(q, found, best, revised, atLimit),
    summary: `${controls[0].options![v.repair]} · ${speeds[v.speed]}% · ${round(q.module)} °C · ${round(q.fanWatts, 4)} W`,
    limits: [check('Sustained module temperature', q.feasible, `${round(q.module, 3)} °C against 55 °C`)],
    objective: check(
      'Lowest fan power',
      q.feasible && q.fanWatts <= best.fanWatts + 1e-12,
      !q.feasible
        ? 'The steady temperature needs attention first.'
        : q.fanWatts > best.fanWatts + 1e-12
          ? 'A lower setting can hold the temperature limit.'
          : 'No passing service and speed setting uses less fan power.',
    ),
    result: [
      metric('flow', 'Operating flow', 'L/s', q.flow * 1000, 3),
      metric('head', 'Operating pressure', 'Pa', q.head, 3),
      metric('power', 'Fan input', 'W', q.fanWatts, 5),
      metric('h', 'External coefficient', 'W/(m²·K)', q.h, 2),
      metric('sink', 'Steady sink', '°C', q.sink, 3),
      metric('module', 'Steady module', '°C', q.module, 3),
      metric('margin', 'Thermal margin', 'K', limit - q.module, 3),
    ],
    events,
    live: (f) => {
      const z = q.at(range(f) * span)
      return [
        metric('time', 'Power-on time', 'min', (f * span) / 60),
        metric('m', 'Module', '°C', z.module),
        metric('s', 'Sink', '°C', z.sink),
        metric('contact', 'To the sink', 'W', z.conducted, 3),
        metric('room', 'To the room', 'W', z.rejected, 3),
        metric('stored', 'Rate of energy storage', 'W', z.stored, 3),
      ]
    },
    caption: (f) => {
      const z = q.at(range(f) * span)
      return (
        `The module is ${round(z.module - z.sink, 2)} K above the sink. ` +
        (transitionGap(z.module, limit) === 0
          ? 'The module is exactly at the 55 °C limit and still gaining heat.'
          : z.module > limit
            ? 'It has already passed the studio limit.'
            : q.feasible
              ? 'The heat sink approaches equilibrium from below.'
              : 'This frame is still cool enough. The steady calculation predicts overheating later.')
      )
    },
    tables: [
      table(
        'Intake inspection at full speed',
        ['Station', 'Flow (L/s)', 'Module (°C)', 'Sink (°C)', 'Difference (K)'],
        [repaired, found].map((r, i) => [
          i ? 'As found' : 'Healthy reference',
          round(1000 * r.flow, 3),
          round(r.module, 3),
          round(r.sink, 3),
          round(r.module - r.sink, 3),
        ]),
        `Both simulated units run at ${q.heat} W in ${q.ambient} °C air until steady. Inspect the unmodified unit here even after selecting a repair.`,
      ),
      curve,
      table(
        'Thermal history',
        ['Time (min)', 'Module (°C)', 'Sink (°C)', 'Contact (W)', 'Room (W)', 'Stored (W)'],
        sample(30, (f) => {
          const z = q.at(f * span)
          return [
            fmt(f * 30),
            round(z.module, 3),
            round(z.sink, 3),
            round(z.conducted, 3),
            round(z.rejected, 3),
            round(z.stored, 3),
          ]
        }),
        'Stored power is electrical heat input minus the heat leaving the sink. A positive number means the two nodes together still gain energy.',
      ),
      table(
        'Separate heat and room test',
        [
          'Experiment',
          'Input (W)',
          'Ambient (°C)',
          'Fan flow (L/s)',
          'Steady module (°C)',
          'Steady sink (°C)',
        ],
        [
          free,
          cameraTest({ ...v, testW: 0 }, revised, true),
          cameraTest({ ...v, speed: 0 }, revised, true),
          cameraTest(
            { ...v, testAmbient: free.ambient > 40 ? free.ambient - 5 : free.ambient + 5 },
            revised,
            true,
          ),
        ].map((r, i) => [
          ['Your test', 'Power off', 'Fan off', 'Move room by 5 K'][i],
          r.heat,
          r.ambient,
          round(r.flow * 1000, 3),
          round(r.module, 3),
          round(r.sink, 3),
        ]),
        'These ungraded tests use your current service choice and separate test controls. The design checks always use the studio conditions.',
      ),
      table(
        'Reduced power-off test',
        ['Time (s)', 'Time constants', 'Module (°C)', 'Excess over room (K)'],
        [0, 15, 30, 60, 120, 180, 300, 600].map((t) => [
          t,
          fmt(t / 60),
          round(reducedCooling(t)),
          round(reducedCooling(t) - 20),
        ]),
        'A separate, single-node module starts at 80 °C in a 20 °C room. With constant properties, no internal heating and a 60 s time constant its excess temperature decays exponentially.',
      ),
      table(
        'If studio conditions and contact vary',
        [
          'Case',
          'Heat (W)',
          'Room (°C)',
          'Change in contact resistance (K/W)',
          'Steady module (°C)',
          'Margin (K)',
        ],
        cameraBounds(v, revised).map((z) => [
          ['Coolest', 'Nominal', 'Warmest'][z.side + 1],
          z.heat,
          z.ambient,
          round(z.dR),
          bound(z.module, 3, z.side),
          bound(z.margin, 3, z.side === 1 ? -1 : z.side === -1 ? 1 : 0),
        ]),
        'Ungraded sensitivity test. The room varies by ±0.5 K, input by ±0.5 W and interface resistance by ±0.02 K/W. Hold airflow fixed. All three increases warm the module, so the outer rows bound every combination. A negative margin means the module exceeds 55 °C. Bounds round outward.',
      ),
    ],
    test: {
      question: 'Which fault best explains the full-speed inspection before service?',
      options: [
        'The inlet obstructs the external airflow.',
        'The module makes poor thermal contact with the sink.',
        'The fan is off.',
      ],
      answer: revised ? 0 : 1,
      explain: revised
        ? 'The as-found unit loses airflow at full speed. The same module-to-sink temperature drop rules against a change in interface resistance.'
        : 'The as-found unit moves the expected air. The excess temperature drop is across the interface. That points to contact resistance.',
      numerical: 'From the full-speed as-found readings, what is the module-to-sink thermal resistance?',
      target: found.R,
      unit: 'K/W',
      tolerance: 0.005,
      calculation: `At steady state the full ${q.heat} W crosses the contact. Divide the ${fmt(found.module - found.sink, 3)} K temperature difference by ${q.heat} W to obtain ${fmt(found.R)} K/W.`,
      defend: revised
        ? 'Which inference from the earlier case changed? Cite a reading and compare the electrical cost of your chosen speed with the next higher or lower setting.'
        : 'Which intervention do you recommend? Compare its steady thermal margin and fan power with the nearest competing setting.',
      criterion:
        'I located the thermal bottleneck with a reading and weighed a temperature margin against the power of another speed setting.',
    },
  }
}

export function coolingCase(revised = false): Case {
  const { ambient, heat } = fixed(revised)
  const best = quietest(revised)
  const warm = (speed: number) => cameraBounds({ ...start(revised), repair: best.repair, speed }, revised)[2]
  const example = (name: string, repair: number, speed: number, why: string) => {
    const values = { ...start(revised), repair, speed }
    const q = cameraTest(values, revised)
    return {
      name,
      values,
      why: `At ${speeds[speed]}% the module approaches ${round(q.module, 2)} °C on ${round(q.fanWatts, 4)} W of fan power. ${why}`,
    }
  }
  return {
    id: 'cooling',
    number: 'C',
    title: 'Keep the camera cool',
    revised,
    intro:
      'A sealed camera overheats on a long take. Diagnose the heat path and choose the least fan power that keeps it running.',
    job: revised
      ? 'A second camera arrives from the hot stage. The room is now 40 °C and the camera produces 22 W. A fresh inspection is on the bench. Does your original repair still make sense?'
      : 'A sealed 24 W camera overheated in the 35 °C studio even with the fan at full speed. Is the inlet blocked, or is heat trapped at the interface?',
    given: [
      `The camera and external heat sink start at ${ambient} °C. All ${heat} W of internal heat must cross one interface and reach the room through the sink. The fan sits outside the enclosure.`,
      'The healthy interface has resistance 0.20 K/W. Poor seating raises that resistance. An inlet obstruction raises the resistance to airflow. Exactly one fault is present. Use the full-speed inspection to find which one.',
      'Choose one service action and a fan speed in 5% increments. Reseating restores normal contact. Clearing the inlet restores normal flow resistance. Working on a healthy part leaves it unchanged.',
      'The separate heat and room controls affect only the ungraded test table. Its air temperature and heat input can differ from the studio.',
    ],
    requirements: [
      'Keep the module at or below 55 °C for a continuous take. A cool startup frame alone cannot pass.',
      'Minimize electrical fan power across all available speeds and service choices. Explain the diagnosis with the as-found full-speed data.',
    ],
    controls,
    start: start(revised),
    playSeconds: 12,
    trace: (seconds) =>
      `The full replay shows 30 min of heating in ${seconds} s. The limit applies at steady state, even if the camera is still warming when the replay ends.`,
    formulas: [
      eq`\Delta p_f=60s^2-250000Q^2,\quad \Delta p_s=bQ^2,\quad \Delta p_f=\Delta p_s`,
      eq`P_f=\frac{\Delta p_s Q}{0.35},\qquad h=4.5+17.5\sqrt{Q/0.010}`,
      eq`C_m\dot T_m=P-(T_m-T_s)/R`,
      eq`C_s\dot T_s=(T_m-T_s)/R-hA(T_s-T_a)`,
      eq`T_{m,\infty}=T_a+P\left(R+\frac{1}{hA}\right)`,
      eq`T_{off}(t)=20+60e^{-t/(60\,\mathrm{s})}`,
    ],
    theory: [
      'Use fan speed fraction s from 0 to 1, pressure rise in Pa and volume flow Q in m³/s. The healthy system coefficient b is 350,000 Pa·s²/m⁶. An obstructed inlet has b = 1,500,000 in the same units. The nonnegative curve intersection supplies the operating point.',
      'These curves and the square-root convection fit are synthetic exercise data. At zero flow the exposed sink still has a natural-convection coefficient of 4.5 W/(m²·K). At 0.010 m³/s the coefficient reaches 22 W/(m²·K). The fit is limited to this flow range. Its effective area A is 0.10 m².',
      'At fixed air density the fan model follows speed similarity. Fan power uses a constant 35% efficiency. The fan exhaust carries its own heat away from the camera.',
      'Tₘ, Tₛ and Tₐ are module, sink and room temperatures. Use seconds, watts and K/W for contact resistance R. Thermal capacities Cₘ and Cₛ are 160 and 320 J/K. Each node is internally uniform.',
      'For this constant heating step the two temperatures approach their steady values from below. The replay evaluates the two decaying modes directly. In the separate one-node power-off test a single exponential remains.',
    ],
    exceptions: [
      'A real fan curve can have stall, leakage and minimum-speed restrictions. The teaching fit cannot predict an arbitrary fin stack, enclosure or airflow path.',
      'The two-node model misses local hot spots, solar load, radiative exchange, internal bypass paths and changing properties. Validate component temperatures with instrumentation before specifying hardware.',
    ],
    sources: [
      source(
        'AMCA, fan performance curves',
        'https://www.amca.org/educate/articles-and-technical-papers/amca-inmotion-articles/straightening-out-fan-curves.html',
      ),
      source(
        'AMCA handbook, fan laws',
        'https://www.amca.org/assets/resources/public/pdf/Publications/ansi-amca-99-25-standards-handbook.pdf#page=43',
      ),
      source(
        'MIT OpenCourseWare, thermal modeling and heat sinking',
        'https://ocw.mit.edu/courses/6-622-power-electronics-spring-2023/mit6_622_s23_lec16_hand.pdf#page=5',
      ),
    ],
    lessons: [
      ['10-04', 'Operating point'],
      ['11-01', 'Contact resistance'],
      ['11-02', 'Convection'],
      ['11-04', 'Transient cooling'],
    ],
    examples: [
      example('Full fan, no service', 0, 20, 'The fault still leaves the camera too hot.'),
      example('One step too slow', best.repair, best.level - 1, 'This setting misses the studio limit.'),
      example('Least fan power', best.repair, best.level, 'This is the first passing speed after service.'),
      example(
        'More thermal margin',
        best.repair,
        20,
        'This passes with additional margin at higher electrical cost.',
      ),
    ],
    explanation: [
      revised
        ? 'At full speed the flow drops from 10 to about 5.86 L/s. The contact still drops 4.4 K across 22 W. Clear the inlet.'
        : 'Both test units move 10 L/s. Across the as-found interface 24 W causes a 16.8 K temperature drop. Reseating restores the drop to 4.8 K.',
      `With the repaired unit at ${speeds[best.level]}%, the fan supplies ${round(best.flow * 1000, 2)} L/s at ${round(best.head, 3)} Pa. Its input is ${round(best.fanWatts, 5)} W. The air-side conductance is ${round(best.UA, 3)} W/K.`,
      `The sink approaches ${round(best.sink, 2)} °C. Add ${round(best.R * heat, 2)} K for the module. The next lower speed misses 55 °C. A scan of all 63 service and speed combinations confirms the minimum.`,
      revised
        ? `The extra sensitivity test changes the decision. Even at full speed the warmest case reaches ${round(warm(20).module, 3)} °C. Holding 55 °C throughout that wider range would require less heat, a cooler room or a better heat path.`
        : `The separate warmest case reaches ${round(warm(best.level).module, 3)} °C at the minimum setting. If the crew needed to cover that wider range, 55% fan speed would hold it to ${round(warm(11).module, 3)} °C. The extra fan power buys margin.`,
    ],
    run: (v) => experiment(v, revised),
  }
}
