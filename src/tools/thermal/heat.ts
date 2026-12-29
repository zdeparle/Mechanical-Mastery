import type { Case, Tool } from '../types'
import { convection, cooling, radiation, stefanBoltzmann as sigma, transitionGap } from '../../rigs/physics'
import {
  absent,
  codata,
  eq,
  example,
  finite,
  input,
  nonnegative,
  openstax,
  positive,
  read,
  resolved,
} from './fields'

const temperature = (x: number, label: string) => {
  if (finite(x, label) < -273.15)
    throw new RangeError(label + ' must be at or above absolute zero (−273.15 °C).')
  return x
}
const area = input('area', 'Transfer area', 'm²', 1)
const surface = input('surface', 'Surface temperature', '°C', 100)
const ambient = input('ambient', 'Fluid temperature', '°C', 25)
const film = input(
  'h',
  'Convection coefficient',
  'W/(m²·K)',
  25,
  'Use a mean value over the exposed area. Zero represents no convection.',
)
const conduct = input('k', 'Thermal conductivity', 'W/(m·K)', 50)
const heatDirection = (q: number) =>
  q > 0
    ? 'Heat leaves the surface.'
    : q < 0
      ? 'Heat enters the surface. The negative sign gives its direction.'
      : 'The net heat rate is zero.'
function rateReadings(q: number, A: number) {
  return [
    read('rate', 'Signed heat rate', 'W', q),
    read('flux', 'Signed heat flux', 'W/m²', resolved(q / A, 'heat flux', q !== 0)),
  ]
}

const conduction: Case = {
  id: 'conduction',
  lesson: '11-01',
  label: 'Conduction · plane wall',
  inputs: [
    area,
    input('first', 'First face temperature', '°C', 100),
    input('second', 'Second face temperature', '°C', 25),
    conduct,
    input('thickness', 'Wall thickness', 'mm', 100),
  ],
  equation: eq`R=\frac{L}{kA},\qquad \dot Q=\frac{T_1-T_2}{R}`,
  setup:
    'Steady one-dimensional conduction through a uniform wall with constant conductivity and no heat generation. Positive heat flow goes from the first face to the second.',
  reasoning: [
    'Use the wall thickness L in meters and the face area A in m². A 2 mm pad on a 100 cm² seat gives L = 0.002 m and A = 0.01 m².',
    'Divide thickness by conductivity k times area to find the total resistance in K/W.',
    'Subtract the second face temperature from the first. A Celsius difference has the same numerical size as a kelvin difference.',
    'Divide the temperature drop by resistance to get watts. Divide the result by area to get watts per square meter.',
  ],
  limits:
    'These are surface temperatures. Air temperatures alone would require additional convection terms. A small heat source on a large wall also causes heat to spread sideways.',
  examples: [
    example('Spreader pad', 'What heat rate sustains a 5 K drop through the pad?', {
      area: 0.01,
      first: 40,
      second: 35,
      k: 0.8,
      thickness: 2,
    }),
    example(
      'Cold face first',
      'How does reversing the temperature order change the heat rate and resistance?',
      { area: 0.01, first: 35, second: 40, k: 0.8, thickness: 2 },
    ),
  ],
  solve(v) {
    const A = positive(v.area, 'Transfer area')
    const L = resolved(positive(v.thickness, 'Wall thickness') / 1000, 'thickness in meters', true)
    const k = positive(v.k, 'Thermal conductivity')
    const dT =
      temperature(v.first, 'First face temperature') - temperature(v.second, 'Second face temperature')
    const resistance = resolved(L / (k * A), 'wall resistance', true)
    const q = resolved(dT / resistance, 'conduction rate', dT !== 0)
    const interpretation =
      q > 0
        ? 'Heat flows toward the second face. Doubling the thickness at these same face temperatures would halve the rate.'
        : q < 0
          ? 'The second face is hotter, so the signed rate points back toward the first. The thermal resistance remains positive.'
          : 'The two faces have equal temperatures. Finite resistance can coexist with zero heat flow.'
    return {
      readings: [...rateReadings(q, A), read('resistance', 'Wall resistance', 'K/W', resistance)],
      interpretation,
    }
  },
}

const filmTransfer: Case = {
  id: 'convection',
  lesson: '11-02',
  label: 'Convection · surface to fluid',
  inputs: [area, surface, ambient, film],
  equation: eq`\begin{aligned}
  \dot Q&=hA(T_s-T_\infty)\\
  R&=1/(hA)\quad(h>0)
  \end{aligned}`,
  setup:
    'Uniform surface and bulk fluid temperatures with a prescribed mean convection coefficient. Heat leaving the surface is positive.',
  reasoning: [
    'Multiply the film coefficient h by exposed area A to get conductance in W/K. For the cooling plate, 20 W/(m²·K) over 0.06 m² gives 1.2 W/K.',
    'Subtract bulk fluid temperature T∞ from surface temperature Tₛ. The signed heat rate is this difference times conductance.',
    'Take the reciprocal of a positive conductance for thermal resistance.',
  ],
  limits:
    'The coefficient depends on flow, geometry and fluid properties. This calculation uses the value you provide. Radiation and contact paths are excluded.',
  examples: [
    example('Cooling plate', 'How much heat can the air carry away from this plate?', {
      area: 0.06,
      surface: 60,
      ambient: 25,
      h: 20,
    }),
    example('Warm air over a cold plate', 'Which way does heat move when the fluid is warmer?', {
      area: 0.06,
      surface: 10,
      ambient: 25,
      h: 20,
    }),
  ],
  solve(v) {
    const A = positive(v.area, 'Transfer area')
    const h = nonnegative(v.h, 'Convection coefficient')
    const Ts = temperature(v.surface, 'Surface temperature'),
      Ta = temperature(v.ambient, 'Fluid temperature')
    const q = resolved(convection(h, A, Ts, Ta), 'convection rate', h > 0 && Ts !== Ta)
    const resistance =
      h === 0
        ? absent(
            'resistance',
            'Film resistance',
            'K/W',
            'Zero conductance has no finite reciprocal. This ideal limit blocks the convection path.',
          )
        : read('resistance', 'Film resistance', 'K/W', resolved(1 / (h * A), 'film resistance', true))
    return {
      readings: [...rateReadings(q, A), resistance],
      interpretation:
        h === 0
          ? 'With convection switched off, the fluid transfers no heat through this path.'
          : heatDirection(q) + ' An increase in area lowers the total film resistance at the same h.',
    }
  },
}

const radiant: Case = {
  id: 'radiation',
  lesson: '11-03',
  label: 'Radiation · large enclosure',
  inputs: [
    area,
    surface,
    input('walls', 'Enclosure temperature', '°C', 25),
    input('emissivity', 'Surface emissivity', '', 0.9, 'Use a fraction between zero and one.'),
  ],
  equation: eq`\dot Q_{\rm net}=\varepsilon\sigma A(T_s^4-T_w^4)`,
  setup:
    'An opaque diffuse gray surface sees only a large isothermal black enclosure. Net heat leaving the surface is positive. Both fourth powers use kelvins.',
  reasoning: [
    'Convert surface temperature Tₛ and wall temperature T𝓌 to kelvins. For the warm camera, 80 °C and 25 °C become 353.15 K and 298.15 K.',
    'Multiply each fourth power by emissivity ε, area A and the Stefan–Boltzmann constant σ ≈ 5.67037 × 10⁻⁸ W/(m²·K⁴). This gray surface absorbs the same fraction ε of incoming wall radiation.',
    'Subtract the absorbed radiation from the emitted radiation. At equal temperatures the contributions balance.',
  ],
  limits:
    'Other view factors, participating gases, selective coatings and nearby reflecting surfaces require a radiation exchange model.',
  examples: [
    example('Warm camera case', 'How much of the emitted power is offset by the surrounding walls?', {
      area: 0.02,
      surface: 80,
      walls: 25,
      emissivity: 0.9,
    }),
    example('Inside a hot chamber', 'Can a surface emit radiation while gaining energy overall?', {
      area: 0.02,
      surface: 40,
      walls: 95,
      emissivity: 0.65,
    }),
    example('Ideal reflector', 'What remains when emissivity and absorptivity both vanish?', {
      area: 0.02,
      surface: 80,
      walls: 25,
      emissivity: 0,
    }),
  ],
  solve(v) {
    const A = positive(v.area, 'Transfer area'),
      e = finite(v.emissivity, 'emissivity')
    if (e < 0 || e > 1) throw new RangeError('Emissivity must lie between zero and one, inclusive.')
    const surfaceC = temperature(v.surface, 'Surface temperature'),
      wallsC = temperature(v.walls, 'Enclosure temperature')
    const Ts = surfaceC + 273.15,
      Tw = wallsC + 273.15
    const emitted = e === 0 ? 0 : resolved(radiation(e, A, Ts, 0), 'emitted power', Ts > 0)
    const absorbed = e === 0 ? 0 : resolved(radiation(e, A, Tw, 0), 'absorbed power', Tw > 0)
    // Use the Celsius interval directly. Adding 273.15 can erase a small
    // difference before subtraction, even though both fourth powers are finite.
    const q =
      e === 0 || surfaceC === wallsC
        ? 0
        : resolved(
            e * sigma * A * (surfaceC - wallsC) * (Ts + Tw) * (Ts * Ts + Tw * Tw),
            'net radiation',
            surfaceC !== wallsC,
          )
    return {
      readings: [
        ...rateReadings(q, A),
        read('emitted', 'Emitted power', 'W', emitted),
        read('absorbed', 'Absorbed power', 'W', absorbed),
      ],
      interpretation:
        e === 0
          ? 'This ideal surface emits and absorbs nothing in the gray model. Incident radiation is reflected.'
          : q === 0
            ? 'The two temperatures match. Emission and absorption balance exactly.'
            : heatDirection(q) +
              ' The net rate compares the two fourth powers. Raising the temperature difference alone to the fourth power would lose the sign.',
    }
  },
}

const transient: Case = {
  id: 'cooling',
  lesson: '11-04',
  label: 'Lumped heating or cooling',
  inputs: [
    input('initial', 'Initial solid temperature', '°C', 80),
    ambient,
    input('time', 'Elapsed time', 's', 180),
    input('volume', 'Solid volume', 'cm³', 50),
    input('area', 'Exposed area', 'm²', 0.02),
    input('density', 'Solid density', 'kg/m³', 2700),
    input('specific', 'Specific heat capacity', 'J/(kg·K)', 900),
    input('k', 'Solid thermal conductivity', 'W/(m·K)', 170),
    film,
  ],
  equation: eq`\begin{aligned}
  C&=\rho cV,\quad L_c=V/A\\
  \mathrm{Bi}&=hL_c/k\\
  \tau&=C/(hA)\quad(h>0)\\
  T&=T_\infty+(T_0-T_\infty)e^{-t/\tau}\\
  \dot Q_{\rm out}&=hA(T-T_\infty)\\
  Q_{\rm out}&=C(T_0-T)
  \end{aligned}`,
  setup:
    'One solid initially at a uniform temperature exchanges heat only by convection with a fixed environment. All properties stay constant. Heat transferred out of the solid is positive.',
  reasoning: [
    'Multiply volume V in m³ by density ρ in kg/m³ to find mass. Multiply by specific heat c to find heat capacity C in J/K.',
    'The characteristic length is solid volume divided by exposed area. Compare h times that length with conductivity k. A Biot number below 0.1 supports a uniform-temperature estimate.',
    'For positive h the time constant is C/(hA). After one time constant about 37% of the initial temperature difference remains.',
    'The signed drop from the initial temperature T₀ to the current temperature T gives heat released when multiplied by C. The current rate depends on the difference from the fluid temperature T∞.',
  ],
  limits:
    'At larger Biot numbers the core and surface can respond at different rates. The 0.1 check is a guideline. Variable airflow, internal heating, radiation and phase changes need other models.',
  examples: [
    example('Warm metal block', 'How much temperature difference remains after three minutes?', {
      initial: 80,
      ambient: 25,
      time: 180,
      volume: 50,
      area: 0.02,
      density: 2700,
      specific: 900,
      k: 170,
      h: 25,
    }),
    example('Cold part in a warm bath', 'What is the sign of the heat released when a part warms up?', {
      initial: 12,
      ambient: 70,
      time: 90,
      volume: 12,
      area: 0.005,
      density: 7800,
      specific: 460,
      k: 45,
      h: 180,
    }),
    example('Insulating block', 'Does one temperature still represent this entire part?', {
      initial: 80,
      ambient: 25,
      time: 180,
      volume: 200,
      area: 0.024,
      density: 1200,
      specific: 1400,
      k: 0.25,
      h: 100,
    }),
    example(
      'Camera module',
      'These equivalent properties give a 60 J/K camera module. With power off, how warm is it after one time constant?',
      {
        initial: 80,
        ambient: 20,
        time: 60,
        volume: 25,
        area: 0.05,
        density: 2400,
        specific: 1000,
        k: 150,
        h: 20,
      },
    ),
  ],
  solve(v) {
    const initial = temperature(v.initial, 'Initial solid temperature'),
      Ta = temperature(v.ambient, 'Fluid temperature')
    const t = nonnegative(v.time, 'Elapsed time'),
      h = nonnegative(v.h, 'Convection coefficient')
    const A = positive(v.area, 'Exposed area'),
      V = resolved(positive(v.volume, 'Solid volume') * 1e-6, 'volume in cubic meters', true)
    const k = positive(v.k, 'Solid thermal conductivity'),
      rho = positive(v.density, 'Solid density')
    const c = positive(v.specific, 'Specific heat capacity'),
      C = resolved(V * rho * c, 'heat capacity', true)
    const L = resolved(V / A, 'characteristic length', true),
      Bi = resolved((h * L) / k, 'Biot number', h > 0)
    const tau = h === 0 ? null : resolved(C / (h * A), 'time constant', true)
    const x = tau === null ? 0 : t / tau
    const dT = initial - Ta
    const temperatureLost = dT * -Math.expm1(-x)
    const T = tau === null || x < 0.5 ? initial - temperatureLost : cooling(initial, Ta, t, tau)
    const power = h * A * dT * Math.exp(-x)
    const warning = transitionGap(Bi, 0.1) >= 0
    const interpretation =
      h === 0
        ? 'The convection path is closed. With no other heat transfer, the solid remains at its initial temperature.'
        : dT === 0
          ? 'The solid starts at the fluid temperature. There is no driving difference for heat transfer.'
          : t === 0
            ? 'At the initial instant no heat has accumulated. The instantaneous transfer rate can already be nonzero.'
            : dT > 0
              ? 'The solid cools toward the fluid temperature. The positive energy reading gives the heat it has released so far.'
              : 'The solid warms toward the fluid temperature. Energy leaves the fluid and enters the solid, so the heat released is negative.'
    return {
      readings: [
        read(
          'temperature',
          'Solid temperature',
          '°C',
          T,
          warning ? 'Uniform estimate only. Check internal gradients before using this value.' : undefined,
        ),
        read('rate', 'Current outward heat rate', 'W', power),
        read(
          'released',
          'Heat released to date',
          'J',
          resolved(C * temperatureLost, 'heat released', t > 0 && h > 0 && dT !== 0),
        ),
        tau === null
          ? absent('tau', 'Time constant', 's', 'No finite time constant exists with zero conductance.')
          : read('tau', 'Time constant', 's', tau),
        read('capacity', 'Heat capacity', 'J/K', C),
        read('length', 'Characteristic length', 'mm', L * 1000),
        read(
          'biot',
          'Biot number',
          '',
          Bi,
          warning
            ? 'At or above the usual 0.1 screening threshold.'
            : 'Below the usual 0.1 screening threshold.',
        ),
      ],
      interpretation,
      ...(warning
        ? {
            caution:
              'The Biot number calls the uniform-temperature approximation into question. Use a spatial conduction model or compare core and surface readings.',
          }
        : {}),
    }
  },
}

export const heat: Tool = {
  id: 'heat',
  title: 'Heat transfer and cooling',
  lesson: '11-04',
  prompt: 'Which path carries the heat, and how does a solid respond after the surroundings change?',
  search:
    'Fourier plane wall conduction resistance convection heat flux radiation emissivity Stefan Boltzmann lumped capacitance transient cooling heating time constant Biot',
  sources: [
    {
      label: 'MIT Unified Engineering, wall conduction and convection',
      url: 'https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node123.html',
    },
    {
      label: 'OpenStax University Physics II, heat transfer mechanisms',
      url: openstax + '1-6-mechanisms-of-heat-transfer',
    },
    {
      label: 'MIT Unified Engineering, emission and absorption by real surfaces',
      url: 'https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node135.html',
    },
    {
      label: 'BYU ME 340, lumped capacitance and the Biot criterion',
      url: 'https://www.et.byu.edu/~vps/ME340/TABLES/5.1.pdf',
    },
    codata,
  ],
  cases: [conduction, filmTransfer, radiant, transient],
}
