import type { Case, Tool, Values } from '../types'
import { shaft, transitionGap } from '../../rigs/physics'
import { amount, checked, examples, exceeds, field, reading, share } from './common'

type Mode = 'power' | 'torque'
const degree = Math.PI / 180

function inputs(mode: Mode) {
  return [
    mode === 'power'
      ? field(
          'power',
          'Mechanical power P',
          'kW',
          10,
          'Positive power drives the shaft. Negative power absorbs work from it.',
        )
      : field('torque', 'Applied torque T', 'N·m', 80, 'Treat the opposite end as the reference for twist.'),
    field(
      'speed',
      'Rotation rate',
      'rpm',
      mode === 'power' ? 1500 : 0,
      mode === 'power' ? 'Use a nonzero signed rate.' : 'Use zero for a stationary shaft.',
    ),
    field('diameter', 'Solid shaft diameter d', 'mm', 30),
    field('length', 'Length between ends L', 'm', 1),
    field('modulus', 'Shear modulus G', 'GPa', 79),
    field(
      'stress-limit',
      'Shear stress limit',
      'MPa',
      60,
      'Use a project limit. The example is illustrative.',
    ),
    field('twist-limit', 'Total twist limit', '°', 1, 'Maximum angular difference between these two ends.'),
  ]
}

function solve(mode: Mode, v: Values) {
  const d = amount(v.diameter, 'Shaft diameter', 0.001)
  const L = amount(v.length, 'Shaft length')
  const G = amount(v.modulus, 'Shear modulus', 1e9)
  const omega = amount(v.speed, 'Rotation rate', Math.PI / 30, 'signed')
  const shearLimit = amount(v['stress-limit'], 'Shear stress limit', 1e6)
  const angleLimit = amount(v['twist-limit'], 'Total twist limit', degree)
  let P: number, T: number
  if (mode === 'power') {
    P = amount(v.power, 'Mechanical power', 1000, 'signed')
    if (!omega)
      throw new RangeError(
        P === 0
          ? 'At zero speed, zero power leaves the torque unknown. Choose Applied torque to study a stationary shaft.'
          : 'A stationary shaft cannot transmit nonzero mechanical power. Enter a nonzero rotation rate.',
      )
    T = checked(P / omega, P !== 0)
  } else {
    T = amount(v.torque, 'Applied torque', 1, 'signed')
    P = checked(T * omega, T !== 0 && omega !== 0)
  }
  const { J, stress, twist } = shaft(T, L, G, d)
  checked(J, true)
  const shear = checked(Math.abs(stress), T !== 0)
  checked(twist, T !== 0)
  const byStress = checked((shearLimit * J) / (d / 2), true)
  const byTwist = checked((angleLimit * G * J) / L, true)
  const comparison = transitionGap(byStress, byTwist)
  const governing =
    comparison === 0
      ? 'Both limits occur at the same torque.'
      : comparison < 0
        ? 'Surface shear reaches its limit first.'
        : 'The ends reach their twist limit first.'
  const shearFails = exceeds(shear, shearLimit)
  const twistFails = exceeds(Math.abs(twist), angleLimit)
  const fraction = share(T, Math.min(byStress, byTwist))
  const verdict =
    shearFails && twistFails
      ? 'This load exceeds both limits. A larger diameter would reduce both shear and twist.'
      : shearFails
        ? 'The twist is within its limit, but the surface shear is too high. Shortening the shaft alone cannot lower that stress.'
        : twistFails
          ? 'The shear is within its limit, but the ends rotate too far apart. A shorter shaft would twist less at this torque.'
          : fraction
            ? 'This torque uses about ' + fraction + ' of the available capacity.'
            : 'The applied torque meets both entered limits.'
  const interpretation =
    T === 0
      ? 'The shaft carries no torque. A rotation rate alone produces no elastic twist in this model.'
      : omega === 0
        ? 'The ends hold a torque at rest. The shaft carries shear even though mechanical power is zero.'
        : P < 0
          ? 'The torque opposes the spin. Energy leaves the shaft at this end.'
          : 'Torque and spin have the same sign. Energy enters the shaft at this end.'
  const readings = [
    mode === 'power'
      ? reading('torque', 'Transmitted torque', 'N·m', T)
      : reading('power', 'Mechanical power', 'kW', checked(P / 1000, P !== 0)),
    reading(
      'stress',
      'Peak shear stress magnitude',
      'MPa',
      checked(shear / 1e6, T !== 0),
      'At the outer radius.',
    ),
    reading(
      'twist',
      'Signed twist between ends',
      '°',
      twist / degree,
      'The relative angle follows the applied torque.',
    ),
    reading('omega', 'Angular velocity', 'rad/s', omega),
    reading('polar', 'Polar second moment J', 'mm⁴', J * 1e12),
    reading('shear-capacity', 'Torque limit from shear', 'N·m', byStress, 'Magnitude.'),
    reading('twist-capacity', 'Torque limit from twist', 'N·m', byTwist, 'Magnitude.'),
  ]
  return {
    readings,
    interpretation: interpretation + ' ' + governing + ' ' + verdict,
    caution:
      shear / G >= 0.01
        ? 'The surface shear strain reaches at least 1%. Check the elastic range of the actual material before relying on this twist.'
        : undefined,
  }
}

function make(mode: Mode): Case {
  const controls = inputs(mode)
  const powered = mode === 'power'
  return {
    id: mode,
    label: powered ? 'Power and speed' : 'Applied torque',
    inputs: controls,
    setup:
      'A straight, solid circular shaft carries a steady torque. Take spin, applied end torque and twist as positive by the same right-hand rule. Use a constant shear modulus and an elastic response. The angle φ is in radians in the equation.',
    equation: powered
      ? String.raw`\begin{aligned}
      \omega&=2\pi N/60 & T&=P/\omega\\
      J&=\pi d^4/32 & |\tau|_{\max}&=|T|d/(2J)\\
      \phi&=TL/(GJ)
      \end{aligned}`
      : String.raw`\begin{aligned}
      P&=T\omega & J&=\pi d^4/32\\
      |\tau|_{\max}&=|T|d/(2J) & \phi&=TL/(GJ)
      \end{aligned}`,
    reasoning: powered
      ? [
          'Convert the rate N from revolutions per minute to radians per second. In the direct drive example, 1,500 rpm gives 50π rad/s. Transmitting 10,000 W takes about 63.66 N·m.',
          'The 30 mm shaft has a radius of 0.015 m. Multiply the torque by this radius and divide by the polar second moment J in m⁴. The surface stress is about 12 million pascals, or 12 MPa.',
          'Over 1 m at G = 79 GPa, the twist is about 0.0101 rad or 0.581°. Halving the speed at the same power doubles both torque and twist.',
        ]
      : [
          'Multiply the torque by the angular velocity in rad/s. In the held shaft example, the applied torque is 80 N·m and the power is zero because the end is stationary.',
          'Shear stress grows from zero at the center to a peak at the surface. For solid shafts carrying the same torque, doubling the diameter reduces peak shear to one eighth and twist to one sixteenth.',
          'Solve each limit for the torque magnitude. Multiply the shear limit by 2J/d and the twist limit in radians by GJ/L. For the held shaft these give about 318 N·m and 110 N·m. The smaller value controls.',
        ],
    limits:
      'The two limits are exercise inputs. Keyways, shoulders, bending, fatigue and torque spikes can govern a real shaft. Power here is mechanical power at one end, with no bearing or drive losses.',
    solve: (v) => solve(mode, v),
    examples: powered
      ? examples(controls, [
          ['Direct drive', {}, 'Which of the two limits would the drive reach first as power rises?'],
          [
            'Half speed',
            { speed: 750 },
            'At the same 10 kW, can the shaft meet the shear limit and still twist too far?',
          ],
          [
            'Reverse rotation',
            { speed: -1500 },
            'How can the shaft deliver the same positive power with a negative torque?',
          ],
        ])
      : examples(controls, [
          [
            'Held against a stop',
            {},
            'How can the surface carry shear while the shaft transmits zero power?',
          ],
          [
            'A braking torque',
            { torque: -80, speed: 1500 },
            'What does the sign of the mechanical power say about the energy transfer?',
          ],
          [
            'Short coupling',
            { length: 0.25, torque: 240, speed: 500 },
            'Why can a shorter shaft carry more torque at the same twist limit with no change in shear capacity?',
          ],
        ]),
  }
}

export const shaftDrive: Tool = {
  id: 'torsion',
  title: 'Shaft torque and twist',
  lesson: '05-04',
  prompt: 'Can a shaft carry the torque and still twist too far for the coupling?',
  search:
    'shaft torsion calculator power torque speed rpm twist angle stiffness stress shear modulus solid round shaft polar moment stall braking',
  cases: [make('power'), make('torque')],
  sources: [
    {
      label: 'University of Illinois · elastic torsion of circular shafts',
      url: 'https://mechref.engr.illinois.edu/sol/torsion.html',
    },
    {
      label: 'OpenStax University Physics I §10.8 · rotational work and power',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion',
    },
  ],
}
