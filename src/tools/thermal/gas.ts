import type { Case, Tool, Values } from '../types'
import { gasConstant as R, ideal, transitionGap } from '../../rigs/physics'
import { codata, eq, example, finite, input, openstax, positive, read, resolved } from './fields'

const equationOfState = {
  label: 'NASA Glenn, equation of state',
  url: 'https://www.grc.nasa.gov/www/k-12/airplane/eqstat.html',
}
function pressureKPa(n: number, T: number, V: number) {
  return resolved(
    ideal(n, T, resolved(V / 1000, 'volume in cubic meters', true)) / 1000,
    'absolute pressure',
    true,
  )
}
const gasFields = {
  pressure: input(
    'pressure',
    'Absolute pressure',
    'kPa',
    101.325,
    'Add local atmospheric pressure to a gauge reading first.',
  ),
  volume: input('volume', 'Gas volume', 'L', 24.5),
  amount: input('amount', 'Amount of gas', 'mol', 1, 'Use moles of gas, excluding any condensed material.'),
  temperature: input('temperature', 'Absolute temperature', 'K', 300),
}
type StateKey = keyof typeof gasFields
const gasSetup =
  'A uniform ideal gas in equilibrium. Both pressure and temperature use absolute scales. One kPa·L equals one joule.'
const gasLimit =
  'At high density or near condensation, compare with real-fluid data. A partly liquid charge needs a phase balance.'
const gasReasons = [
  'In pV = nRT, p is absolute pressure, V is volume, n counts moles and T is in kelvins. Each quantity must be positive.',
  'Use R ≈ 8.31446 J/(mol·K). Pair kilopascals with liters so the volume and pressure product is in joules.',
]
function gasCase(
  key: StateKey,
  equation: string,
  step: string,
  interpretation: string,
  examples: Case['examples'],
): Case {
  const field = gasFields[key]
  return {
    id: key,
    label: 'Find ' + field.label.toLowerCase(),
    inputs: Object.values(gasFields).filter((f) => f.key !== key),
    equation,
    examples,
    setup: gasSetup,
    reasoning: [...gasReasons, step],
    limits: gasLimit,
    solve(v) {
      // One kPa·L equals one joule in the three inverse expressions.
      for (const f of Object.values(gasFields)) if (f.key !== key) positive(v[f.key], f.label)
      const { pressure: p, volume: V, amount: n, temperature: T } = v
      const result =
        key === 'pressure'
          ? pressureKPa(n, T, V)
          : key === 'volume'
            ? (n * R * T) / p
            : key === 'amount'
              ? (p * V) / (R * T)
              : (p * V) / (n * R)
      const value = resolved(result, field.label.toLowerCase(), true)
      const product = resolved(
        (key === 'pressure' ? value : p) * (key === 'volume' ? value : V),
        'state product',
        true,
      )
      return {
        readings: [
          read(key, field.label, field.unit, value),
          read(
            'product',
            'Pressure × volume',
            'J',
            product,
            'A state product. Work during a change also depends on the path.',
          ),
        ],
        interpretation,
      }
    },
  }
}

export const gas: Tool = {
  id: 'gas',
  title: 'Ideal gas law',
  lesson: '09-01',
  prompt: 'Which entry is missing from the cylinder log?',
  search: 'ideal gas solver pV nRT absolute pressure volume amount moles kelvin temperature state piston',
  sources: [equationOfState, codata],
  cases: [
    gasCase(
      'pressure',
      eq`p=\frac{nRT}{V}`,
      'Multiply the amount by R and temperature, then divide by volume.',
      'A smaller chamber gives more pressure for the same charge at the same temperature. A vented chamber can lose gas instead.',
      [
        example('Sealed syringe', 'What pressure does this charge exert before the plunger moves?', {
          volume: 1.2,
          amount: 0.05,
          temperature: 300,
        }),
        example(
          'Larger chamber',
          'The charge occupied 1.2 L before the chamber doubled in size. What pressure does it exert now?',
          { volume: 2.4, amount: 0.05, temperature: 300 },
        ),
      ],
    ),
    gasCase(
      'volume',
      eq`V=\frac{nRT}{p}`,
      'Divide the product nRT by the absolute pressure. Joules per kilopascal give liters.',
      'With pressure and inventory fixed, the piston moves out as the gas warms. Doubling absolute temperature doubles the volume.',
      [
        example('Moving piston', 'How much space does the charge require at room temperature?', {
          pressure: 101.325,
          amount: 1,
          temperature: 293.15,
        }),
        example(
          'Constant pressure heater',
          'The piston holds a fixed pressure as the gas warms from 293.15 K. What volume does it reach?',
          { pressure: 101.325, amount: 1, temperature: 373.15 },
        ),
      ],
    ),
    gasCase(
      'amount',
      eq`n=\frac{pV}{RT}`,
      'Divide the pressure and volume product by the energy per mole RT.',
      'This is an inventory in moles. A mass estimate would also need the molar mass of the gas or mixture.',
      [
        example('Receiver inventory', 'How many moles occupy the receiver at this pressure?', {
          pressure: 250,
          volume: 16,
          temperature: 310,
        }),
        example(
          'After venting',
          'After venting, the receiver is back at its starting temperature. What inventory remains when the pressure has halved from 250 kPa?',
          { pressure: 125, volume: 16, temperature: 310 },
        ),
      ],
    ),
    gasCase(
      'temperature',
      eq`T=\frac{pV}{nR}`,
      'Divide pV by the amount times R. The resulting temperature is in kelvins.',
      'Temperature is proportional to pressure when both the volume and inventory stay fixed. Compare ratios on the absolute scale.',
      [
        example('Gas thermometer', 'What temperature is consistent with this pressure reading?', {
          pressure: 101.325,
          volume: 24.5,
          amount: 1,
        }),
        example(
          'Heated bulb',
          'The sealed bulb reaches a higher pressure. What temperature does that suggest?',
          { pressure: 120, volume: 24.5, amount: 1 },
        ),
      ],
    ),
  ],
}

type Path = 'isothermal' | 'isobaric' | 'isochoric' | 'adiabatic'
const startFields = [
  input('amount', 'Amount of gas', 'mol', 1),
  input('startT', 'Initial temperature', 'K', 300),
  input('startV', 'Initial volume', 'L', 10),
]
const finalV = input('endV', 'Final volume', 'L', 20)
const finalT = input('endT', 'Final temperature', 'K', 400)
const capacityRatio = input(
  'gamma',
  'Heat capacity ratio γ',
  '',
  1.4,
  'Divide heat capacity at fixed pressure by heat capacity at fixed volume. This ratio must exceed one.',
)
const firstLaw =
  'Model a sealed ideal gas with only piston work. Neglect changes in its kinetic and potential energy. Heat Q into the gas and work W by the gas are positive. Then ΔU = Q − W.'
const endpoints =
  'Find each absolute pressure from p = nRT/V. With R ≈ 8.31446 J/(mol·K), moles, kelvins and liters give kilopascals.'
const capacities =
  'From γ = Cₚ/Cᵥ and Cₚ − Cᵥ = R, get the constant molar heat capacity Cᵥ = R/(γ − 1). Multiply nCᵥ by the signed temperature change for ΔU.'

/** Preserve small strokes. Far from unity, subtracting one before log1p
 * can lose a very small V₂/V₁ entirely. */
function logVolumeRatio(v1: number, v2: number) {
  const increment = (v2 - v1) / v1
  if (Math.abs(increment) < 0.5) return Math.log1p(increment)
  const ratio = v2 / v1
  // A subnormal ratio has already discarded significant digits. Difference
  // the two logs before the ratio underflows or overflows.
  return ratio >= 2 ** -1022 && Number.isFinite(ratio) ? Math.log(ratio) : Math.log(v2) - Math.log(v1)
}

function describeTransfer(path: Path, change: number, work: number) {
  if (path === 'isochoric') {
    if (change === 0) return 'The temperature and volume are unchanged.'
    return change > 0
      ? 'The rigid vessel warms. All the heat added raises internal energy.'
      : 'The vessel cools. With no boundary motion, the energy lost leaves as heat.'
  }
  if (work === 0) return 'The piston stays put. This path has no heat, work or energy change.'
  if (path === 'isothermal')
    return work > 0
      ? 'The gas pushes the piston out. Each joule of work requires a joule of heat to keep the gas at the same temperature.'
      : 'Compression supplies work to the gas. An equal amount of heat must leave to keep temperature constant.'
  if (path === 'isobaric')
    return work > 0
      ? 'At fixed pressure, the gas must warm to expand. Incoming heat supplies both the piston work and the rise in internal energy.'
      : 'At fixed pressure the gas cools as it contracts. The heat leaving exceeds the work entering.'
  return work > 0
    ? 'No heat enters. The work done in expansion comes from the gas’s internal energy, so the gas cools.'
    : 'No heat escapes. Work done on the gas raises its temperature.'
}

function follow(path: Path, v: Values) {
  const n = positive(v.amount, 'Amount of gas')
  const T1 = positive(v.startT, 'Initial absolute temperature')
  const V1 = positive(v.startV, 'Initial volume')
  const V2 = path === 'isochoric' ? V1 : positive(v.endV, 'Final volume')
  const p1 = pressureKPa(n, T1, V1)
  const difference = V2 - V1
  let T2 = T1,
    change = 0,
    W = 0,
    U = 0
  if (path === 'isothermal') {
    W = resolved(n * R * T1 * logVolumeRatio(V1, V2), 'isothermal work', difference !== 0)
  } else {
    const gammaGap = finite(v.gamma, 'heat capacity ratio') - 1
    if (gammaGap <= 0)
      throw new RangeError(
        'Use a heat capacity ratio greater than one so the molar heat capacity is positive.',
      )
    if (path === 'isochoric') {
      T2 = positive(v.endT, 'Final absolute temperature')
      change = T2 - T1
    } else if (path === 'isobaric') {
      T2 = T1 * (V2 / V1)
      change = resolved(T1 * (difference / V1), 'temperature change', difference !== 0)
      W = resolved(n * R * change, 'constant-pressure work', difference !== 0)
    } else {
      const exponent = -gammaGap * logVolumeRatio(V1, V2)
      T2 = T1 * Math.exp(exponent)
      change = resolved(T1 * Math.expm1(exponent), 'temperature change', difference !== 0)
    }
    resolved(T2, 'final absolute temperature', true)
    U = resolved((n * R * change) / gammaGap, 'internal energy change', change !== 0)
    if (path === 'adiabatic') W = -U
  }
  const Q = resolved(U + W, 'heat transfer')
  const p2 = path === 'isobaric' ? p1 : pressureKPa(n, T2, V2)
  const work = read('work', 'Work by gas W', 'J', W)
  const heat = read('heat', 'Heat into gas Q', 'J', Q)
  const highRatio = path !== 'isothermal' && transitionGap(v.gamma, 5 / 3) > 0
  return {
    readings: [
      ...(path === 'isochoric' ? [heat, work] : [work, heat]),
      read(
        'energy',
        'Internal energy change ΔU',
        'J',
        U,
        'For this closed system, subtract work by the gas from heat into the gas.',
      ),
      read('temperature', 'Final temperature', 'K', T2),
      read('change', 'Temperature change', 'ΔK', change),
      read('p1', 'Initial absolute pressure', 'kPa', p1),
      read('p2', 'Final absolute pressure', 'kPa', p2),
    ],
    interpretation: describeTransfer(path, change, W),
    ...(highRatio
      ? {
          caution:
            'A ratio above 5/3 implies Cᵥ below 3R/2, the contribution from translation alone in a classical gas. Check the properties or use 5/3 for an ideal monatomic gas.',
        }
      : {}),
  }
}
export const process: Tool = {
  id: 'process',
  title: 'Ideal gas processes',
  lesson: '09-02',
  prompt: 'What supplies the work when the piston moves, and where does the heat go?',
  search:
    'first law heat internal energy pressure volume isothermal isobaric isochoric reversible adiabatic piston gamma',
  sources: [
    { label: 'OpenStax University Physics II, first law', url: openstax + '3-3-first-law-of-thermodynamics' },
    {
      label: 'OpenStax University Physics II, process constraints',
      url: openstax + '3-4-thermodynamic-processes',
    },
    {
      label: 'OpenStax University Physics II, ideal gas heat capacities',
      url: openstax + '3-5-heat-capacities-of-an-ideal-gas',
    },
    {
      label: 'OpenStax University Physics II, adiabatic processes',
      url: openstax + '3-6-adiabatic-processes-for-an-ideal-gas',
    },
  ],
  cases: [
    {
      id: 'isothermal',
      label: 'Isothermal · fixed temperature',
      inputs: [...startFields, finalV],
      equation: eq`\begin{aligned}
      W&=nRT_1\ln(V_2/V_1)\\
      \Delta U&=0,\quad Q=W
      \end{aligned}`,
      setup: firstLaw + ' Reversible motion at constant temperature.',
      reasoning: [
        'Divide the final volume by the initial volume in the same units. For a stroke from 10 to 20 L, the ratio is 2 and its natural logarithm is about 0.693.',
        'Integrating p = nRT/V over volume gives the natural logarithm. Use the final volume on top so compression gives negative work.',
        'Ideal gas internal energy depends only on temperature. With ΔU fixed at zero, heat equals work.',
        endpoints,
      ],
      limits:
        'A fast insulated stroke can change temperature. Free expansion into a vacuum does no piston work even when the final temperature matches the initial one.',
      examples: [
        example('Double the volume', 'How much heat must enter to hold the temperature?', {
          amount: 1,
          startT: 300,
          startV: 10,
          endV: 20,
        }),
        example('Retrace the path', 'When the piston returns, which energy transfers reverse?', {
          amount: 1,
          startT: 300,
          startV: 20,
          endV: 10,
        }),
      ],
      solve: (v) => follow('isothermal', v),
    },
    {
      id: 'isobaric',
      label: 'Isobaric · fixed pressure',
      inputs: [...startFields, finalV, capacityRatio],
      equation: eq`\begin{aligned}
      T_2&=T_1 V_2/V_1\\
      W&=p_1(V_2-V_1)\\
      \Delta U&=n C_v(T_2-T_1)\\
      Q&=\Delta U+W
      \end{aligned}`,
      setup: firstLaw + ' A frictionless piston moves slowly against constant pressure.',
      reasoning: [
        endpoints,
        'At fixed pressure, absolute temperature is proportional to volume. The pressure at the two ends of the stroke must match.',
        'The area under the pressure line is pressure times the signed change in volume. Kilopascals times liters give joules.',
        capacities,
        'Add ΔU and W to find the heat crossing the boundary.',
      ],
      limits:
        'A spring-loaded piston changes the resisting pressure as it moves. Large temperature changes can alter the heat capacities.',
      examples: [
        example('Lift a fixed load', 'How is the heat divided between work and stored energy?', {
          amount: 1,
          startT: 300,
          startV: 10,
          endV: 20,
          gamma: 1.4,
        }),
        example('Cool under load', 'Why does heat leave while the piston does work on the gas?', {
          amount: 0.25,
          startT: 400,
          startV: 8,
          endV: 6,
          gamma: 1.4,
        }),
      ],
      solve: (v) => follow('isobaric', v),
    },
    {
      id: 'isochoric',
      label: 'Isochoric · fixed volume',
      inputs: [...startFields, finalT, capacityRatio],
      equation: eq`\begin{aligned}
      W&=0,\quad p_2=p_1T_2/T_1\\
      Q&=\Delta U=\frac{nR}{\gamma-1}(T_2-T_1)
      \end{aligned}`,
      setup: firstLaw + ' The piston is locked. The gas stays at the initial volume.',
      reasoning: [
        'A change in pressure on a stationary face still gives zero boundary work.',
        capacities,
        'The heat equals ΔU. Compare the two pressures using the absolute temperature ratio.',
        endpoints,
      ],
      limits:
        'A shaft, an electric heater inside the boundary or a leak would add another energy transfer. Heat capacities are held fixed.',
      examples: [
        example('Locked piston', 'Can the pressure increase with no piston work?', {
          amount: 1,
          startT: 300,
          startV: 10,
          endT: 400,
          gamma: 1.4,
        }),
        example('Cooling receiver', 'How much heat leaves this sealed rigid charge?', {
          amount: 2,
          startT: 360,
          startV: 30,
          endT: 300,
          gamma: 1.4,
        }),
      ],
      solve: (v) => follow('isochoric', v),
    },
    {
      id: 'adiabatic',
      label: 'Reversible adiabatic · no heat',
      inputs: [...startFields, finalV, capacityRatio],
      equation: eq`\begin{aligned}
      T_2&=T_1(V_1/V_2)^{\gamma-1}\\
      \Delta U&=n C_v(T_2-T_1)\\
      Q&=0,\quad W=-\Delta U
      \end{aligned}`,
      setup: firstLaw + ' Insulated, frictionless, reversible motion with constant heat capacities.',
      reasoning: [
        'Raise volume to the power γ − 1 and multiply by absolute temperature. This product stays constant, so expansion lowers the temperature.',
        capacities,
        'With zero heat transfer, reverse the sign of ΔU to find the work by the gas.',
        endpoints,
      ],
      limits:
        'Insulation by itself does not give this temperature relation. Friction, shocks and free expansion can generate entropy.',
      examples: [
        example(
          'Insulated expansion',
          'The piston doubles the volume without heat exchange. How far below 300 K does the gas cool?',
          { amount: 1, startT: 300, startV: 10, endV: 20, gamma: 1.4 },
        ),
        example('Compression stroke', 'Where does the work of compression appear in the energy balance?', {
          amount: 0.5,
          startT: 290,
          startV: 8,
          endV: 4,
          gamma: 1.4,
        }),
      ],
      solve: (v) => follow('adiabatic', v),
    },
  ],
}
