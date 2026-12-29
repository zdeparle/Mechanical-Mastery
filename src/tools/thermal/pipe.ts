import type { Case, Input, Tool, Values } from '../types'
import { darcyFactor, gravity, transitionGap } from '../../rigs/physics'
import { absent, eq, example, input, nonnegative, positive, read, resolved } from './fields'

type Fluid = 'water' | 'air' | 'custom'
const pipeFields = (speed: number, bore: number, length: number, roughness: number): Input[] => [
  input(
    'speed',
    'Mean speed',
    'm/s',
    speed,
    'Use the cross-sectional mean. Enter zero for stationary fluid.',
  ),
  input('bore', 'Inside diameter', 'mm', bore),
  input('length', 'Straight length', 'm', length),
  input(
    'roughness',
    'Equivalent roughness',
    'mm',
    roughness,
    'Enter the equivalent sand-grain height, up to 5% of the bore. Zero models a smooth wall.',
  ),
]
const fluidData = {
  water: { density: 998, viscosity: 1.002 },
  air: { density: 1.204, viscosity: 0.01825 },
}
const airPressure = 101325

function line(fluid: Fluid, v: Values) {
  const source = fluid === 'custom' ? v : fluidData[fluid]
  const rho = positive(source.density, 'Density')
  const mu = resolved(positive(source.viscosity, 'Dynamic viscosity') / 1000, 'viscosity in Pa·s', true)
  const speed = nonnegative(v.speed, 'Mean speed')
  const length = nonnegative(v.length, 'Straight length')
  const D = resolved(positive(v.bore, 'Inside diameter') / 1000, 'diameter in meters', true)
  const height = nonnegative(v.roughness, 'Equivalent roughness')
  const quotient = resolved(height / v.bore, 'relative roughness', height > 0)
  const e = transitionGap(quotient, 0.05) === 0 ? 0.05 : quotient
  if (e > 0.05)
    throw new RangeError('Use a roughness no greater than 5% of the inside diameter for this model.')
  const moving = speed > 0
  const flow = resolved((Math.PI * D * D * speed) / 4, 'volume flow', moving)
  const re = resolved((rho * speed * D) / mu, 'Reynolds number', moving)
  const { reynolds: Re, transitional: transition, f } = darcyFactor(re, e)
  const dynamic = resolved(0.5 * rho * speed * speed, 'velocity pressure', moving)
  const loses = moving && length > 0
  // The reduced laminar law avoids multiplying a large 64/Re by a tiny velocity head.
  const dP = resolved(
    f === null ? 0 : Re <= 2300 ? (32 * mu * length * speed) / (D * D) : f * (length / D) * dynamic,
    'pressure loss',
    loses,
  )
  const regime = !moving
    ? 'At rest'
    : Re <= 2300
      ? 'Laminar model'
      : transition
        ? 'Transition estimate'
        : 'Turbulent model'
  const warnings: string[] = []
  if (transition)
    warnings.push(
      'Transition estimate only. Between Reynolds numbers 2300 and 4000 we interpolate the two endpoint factors. The actual loss can depend on inlet disturbances. Use measured data before sizing.',
    )
  if (Re > 1e8)
    warnings.push('This is above the usual Moody chart range. Verify the friction correlation for this flow.')
  if (fluid === 'air') {
    if (dP >= airPressure)
      throw new RangeError(
        'The loss would consume the entire assumed inlet pressure of 101.325 kPa. Recheck the bore and speed or use a compressible flow model.',
      )
    if (Math.max(dynamic, dP) >= 0.05 * airPressure)
      warnings.push(
        'The velocity pressure or friction loss reaches 5% of the assumed inlet pressure. This screen flags possible density changes. Check with a compressible flow model.',
      )
  }
  const interpretation = !moving
    ? 'A closed valve can hold a pressure difference. The straight pipe has no friction drop while the fluid is still.'
    : !length
      ? 'The selected segment has zero length. Flow can be nonzero while its distributed loss is zero.'
      : Re <= 2300
        ? 'Laminar model. The Darcy factor falls as speed rises. Straight-pipe pressure loss still grows in proportion to speed at this bore.'
        : transition
          ? 'The Reynolds number places this case between the two flow models. Compare the same pipe at lower and higher speeds.'
          : 'Turbulent model. The Darcy factor follows the Colebrook equation. It depends on both Reynolds number and roughness relative to the bore.'
  return {
    readings: [
      read('drop', 'Friction pressure drop', 'kPa', resolved(dP / 1000, 'pressure drop in kPa', loses)),
      read('flow', 'Volume flow', 'L/s', flow * 1000),
      read('re', 'Reynolds number', '', Re, regime),
      read('relative', 'Relative roughness', '', e),
      f === null
        ? absent(
            'factor',
            'Darcy friction factor',
            '',
            'Undefined at rest. The pressure loss still has a zero limit.',
          )
        : read(
            'factor',
            'Darcy friction factor',
            '',
            f,
            transition
              ? 'Linear illustration between the laminar and turbulent endpoints.'
              : Re <= 2300
                ? 'Laminar relation 64/Re.'
                : 'Solved from the implicit Colebrook equation.',
          ),
      read(
        'head',
        'Head loss',
        'm',
        resolved(dP / (rho * gravity), 'head loss', loses),
        'Meters of the selected fluid at g = 9.81 m/s².',
      ),
      read(
        'power',
        'Hydraulic power',
        'W',
        resolved(dP * flow, 'hydraulic power', loses),
        'Pressure loss times volume flow. Shaft power also depends on efficiency.',
      ),
      read('rho', 'Density used', 'kg/m³', rho),
      read('mu', 'Dynamic viscosity used', 'mPa·s', source.viscosity),
    ],
    interpretation,
    ...(warnings.length ? { caution: warnings.join(' ') } : {}),
  }
}

function pipeCase(
  id: Fluid,
  label: string,
  inputs: Input[],
  fluid: string,
  examples: Case['examples'],
): Case {
  return {
    id,
    label,
    inputs,
    examples,
    equation: eq`\begin{aligned}
    \dot V &= \pi D^2 u/4,\quad \mathrm{Re}=\rho uD/\mu\\
    f_D &= 64/\mathrm{Re}\quad (0<\mathrm{Re}\le 2300)\\
    x &= -2\log_{10}\!\left(\frac{e}{3.7}+\frac{2.51x}{\mathrm{Re}}\right)\\
    f_D &= 1/x^2\quad(\mathrm{Re}\ge 4000)\\
    \Delta p &= f_D\frac{L}{D}\frac{\rho u^2}{2}\\
    P_h &= \Delta p\,\dot V
    \end{aligned}`,
    setup:
      fluid +
      ' Steady, fully developed Newtonian flow through one horizontal circular pipe at constant density. Loss is inlet pressure minus outlet pressure.',
    reasoning: [
      'Multiply mean speed u by the inside area πD²/4. Use meters for diameter D, kg/m³ for density ρ and Pa·s for dynamic viscosity μ.',
      'At rest the loss is zero. For moving fluid through Re = 2300 use the laminar Darcy factor. Doubling speed then halves the factor.',
      'From Re = 4000, set e to roughness divided by bore. Solve the Colebrook equation for positive x and use 1/x² for the Darcy factor. In between, the tool interpolates the two endpoints for illustration.',
      'Multiply the factor by the length ratio L/D and velocity pressure ρu²/2. Divide the loss in pascals by ρg for head in meters, or multiply by m³/s for hydraulic power in watts.',
    ],
    limits:
      'Wall loss only. Bends, entrances, valves and elevation changes need separate terms. The transition boundaries are approximate. Substantial density changes invalidate this calculation.',
    solve: (v) => line(id, v),
  }
}

export const pipe: Tool = {
  id: 'pipe',
  title: 'Pipe flow and pressure loss',
  lesson: '10-03',
  prompt: 'How much pressure does the fluid lose along a straight pipe?',
  search:
    'Darcy Weisbach Colebrook Reynolds Re Moody friction factor roughness pressure drop head loss pumping power viscosity water air custom laminar turbulent transition',
  sources: [
    {
      label: 'Purdue ME 309, pipe losses and flow regimes',
      url: 'https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Losses_Reading.pdf',
    },
    {
      label: 'Penn State ME 320, Moody chart and Colebrook equation',
      url: 'https://www.me.psu.edu/cimbala/me320web_Spring_2015/Lectures/Tablet_PC_notes/ME320_Lecture_21.pdf',
    },
    {
      label: 'MIT 2.016, fluid properties at 20 °C',
      url: 'https://web.mit.edu/2.016/www/handouts/2005intro_1x.pdf#page=3',
    },
    {
      label: 'NIST, reference viscosity of liquid water',
      url: 'https://srd.nist.gov/jpcrdreprint/1.5036625.pdf#page=5',
    },
    {
      label: 'McGraw Hill, properties of air, Table A.3',
      url: 'https://pro-s3.mhem2.magento.prod.mheducation.com/downloads/products/9781264268221/Appendix_Kolar.pdf#page=3',
    },
    {
      label: 'NASA Glenn, velocity and density changes',
      url: 'https://www.grc.nasa.gov/www/k-12/airplane/machrole.html',
    },
  ],
  cases: [
    pipeCase(
      'water',
      'Water at 20 °C',
      pipeFields(1.5, 25, 10, 0.045),
      'For fresh water near atmospheric pressure, use 998 kg/m³ and 1.002 mPa·s.',
      [
        example('Supply pipe', 'Which flow model applies to this line?', {
          speed: 1.5,
          bore: 25,
          length: 10,
          roughness: 0.045,
        }),
        example(
          'Smooth liner',
          'Keep bore and speed fixed. Which pressure loss remains after roughness drops from 0.045 mm to zero?',
          { speed: 1.5, bore: 25, length: 10, roughness: 0 },
        ),
        example('Closed valve', 'Which quantity loses its definition when the flow stops?', {
          speed: 0,
          bore: 25,
          length: 10,
          roughness: 0.045,
        }),
      ],
    ),
    pipeCase(
      'air',
      'Air at 20 °C',
      pipeFields(6, 50, 5, 0.03),
      'Dry air at 101.325 kPa absolute inlet pressure. Use 1.204 kg/m³ and 0.01825 mPa·s. Keep speed and pressure loss small.',
      [
        example('Bench duct', 'How much power must a fan deliver to the air to overcome wall friction?', {
          speed: 6,
          bore: 50,
          length: 5,
          roughness: 0.03,
        }),
        example('Sampling tube', 'Can flow remain laminar in a narrow air line?', {
          speed: 0.25,
          bore: 5,
          length: 1.2,
          roughness: 0.003,
        }),
      ],
    ),
    pipeCase(
      'custom',
      'Custom fluid',
      [
        input('density', 'Density', 'kg/m³', 1000),
        input(
          'viscosity',
          'Dynamic viscosity',
          'mPa·s',
          1,
          'Use dynamic viscosity μ. Kinematic viscosity ν must first be multiplied by density.',
        ),
        ...pipeFields(0.1, 10, 10, 0.02),
      ],
      'Enter both properties at the operating temperature and pressure.',
      [
        example('Low-speed test', 'How does the friction factor respond when speed doubles?', {
          density: 1000,
          viscosity: 1,
          speed: 0.1,
          bore: 10,
          length: 10,
          roughness: 0.02,
        }),
        example('Uncertain flow', 'Why is a smooth numerical result here insufficient for sizing?', {
          density: 1000,
          viscosity: 1,
          speed: 0.3,
          bore: 10,
          length: 10,
          roughness: 0.02,
        }),
        example('Viscous liquid', 'Does this viscous liquid remain laminar at the stated speed?', {
          density: 875,
          viscosity: 32,
          speed: 0.8,
          bore: 16,
          length: 8,
          roughness: 0.005,
        }),
      ],
    ),
  ],
}
